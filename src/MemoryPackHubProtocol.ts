import { MemoryPackReader } from './memorypack/MemoryPackReader.js';
import { PrimHubAckMessage } from './memorypack/PrimHubAckMessage.js';
import { PrimHubCloseMessage } from './memorypack/PrimHubCloseMessage.js';
import { PrimHubInvocationMessage } from './memorypack/PrimHubInvocationMessage.js';
import { PrimHubStreamInvocationMessage } from './memorypack/PrimHubStreamInvocationMessage.js';
import { PrimHubCancelInvocationMessage } from './memorypack/PrimHubCancelInvocationMessage.js';
import { PrimHubStreamItemMessage } from './memorypack/PrimHubStreamItemMessage.js';
import { PrimHubCompletionMessage } from './memorypack/PrimHubCompletionMessage.js';
import { PrimHubPingMessage } from './memorypack/PrimHubPingMessage.js';
import { PrimHubSequenceMessage } from './memorypack/PrimHubSequenceMessage.js';
import * as signalR from '@microsoft/signalr';
import { PrimHubMessage } from './memorypack/PrimHubMessage.js';
import type { CompletionMessage } from '@microsoft/signalr';
import { PrimHubHandshakeRequestMessage } from './memorypack/PrimHubHandshakeRequestMessage.js';
import { PrimHubHandshakeResponseMessage } from './memorypack/PrimHubHandshakeResponseMessage.js';
import { PrimHubStreamBindingFailureMessage } from './memorypack/PrimHubStreamBindingFailureMessage.js';

export class MemoryPackHubProtocol implements signalR.IHubProtocol {
	public readonly name: string = 'memorypack';
	public readonly version: number = 1;
	public readonly transferFormat: signalR.TransferFormat = signalR.TransferFormat.Binary;

	public parseMessages(input: string | ArrayBuffer, logger: signalR.ILogger): signalR.HubMessage[] {
		if (typeof input === 'string') {
			// Handle JSON handshake response
			try {
				const parsed = JSON.parse(input.replace(/\x1e$/, ''));
				if (parsed.error) {
					return [{ type: signalR.MessageType.Close, error: parsed.error } as any];
				}
				return [];
			} catch {
				return [];
			}
		}
		let inputBinary = <ArrayBuffer>input;
		var reader = new MemoryPackReader(inputBinary);

		const results: signalR.HubMessage[] = [];

		try {
			let [ok, tag] = reader.tryReadUnionHeader();
			if (!ok) return [];
			switch (tag) {
				case 0:
					results.push(PrimHubAckMessage.deserializeCore(reader) as signalR.HubMessage);
					break;
				case 1: {
					const closeMsg = PrimHubCloseMessage.deserializeCore(reader);
					results.push({ type: signalR.MessageType.Close, ...closeMsg } as signalR.HubMessage);
					break;
				}
				case 2:
					results.push(
						PrimHubHandshakeRequestMessage.deserializeCore(reader) as signalR.HubMessage
					);
					break;
				case 3:
					results.push(
						PrimHubHandshakeResponseMessage.deserializeCore(reader) as signalR.HubMessage
					);
					break;
				case 4:
					results.push({ type: signalR.MessageType.Ping } as signalR.PingMessage);
					break;
				case 5:
					results.push({
						type: signalR.MessageType.Sequence,
						...PrimHubSequenceMessage.deserializeCore(reader)
					} as signalR.SequenceMessage);
					break;
				case 6:
					break;
				case 7:
					const invocMsg = {
						type: signalR.MessageType.Invocation,
						...PrimHubInvocationMessage.deserializeCore(reader)
					};
					results.push(invocMsg as signalR.InvocationMessage);
					break;
				case 8:
					results.push({
						type: signalR.MessageType.StreamInvocation,
						...PrimHubStreamInvocationMessage.deserializeCore(reader)
					} as signalR.StreamInvocationMessage);
					break;
				case 9:
					results.push({
						type: signalR.MessageType.CancelInvocation,
						...PrimHubCancelInvocationMessage.deserializeCore(reader)
					} as signalR.CancelInvocationMessage);
					break;
				case 10:
					const streamItem = PrimHubStreamItemMessage.deserializeCore(reader);
					results.push({
						type: signalR.MessageType.StreamItem,
						...streamItem
					} as signalR.StreamItemMessage);
					break;
				case 11:
					results.push({
						type: signalR.MessageType.Completion,
						...PrimHubCompletionMessage.deserializeCore(reader)
					} as signalR.CompletionMessage);
					break;
				default:
					throw new Error('Tag is not found in this MemoryPackUnion');
			}

			return results;
		} catch (e) {
			logger.log(signalR.LogLevel.Error, 'Error parsing message: ' + e);
			return [];
		}
	}

	public writeMessageImpl(message: signalR.HubMessage): Uint8Array {
		switch (message.type) {
			case signalR.MessageType.Invocation:
				const invocationMessageInstance = new PrimHubInvocationMessage();
				Object.assign(invocationMessageInstance, message);
				return PrimHubMessage.serialize(invocationMessageInstance);
			case signalR.MessageType.StreamInvocation:
				const streamInvocationMessageInstance = new PrimHubStreamInvocationMessage();
				Object.assign(streamInvocationMessageInstance, message);
				return PrimHubMessage.serialize(streamInvocationMessageInstance);
			case signalR.MessageType.CancelInvocation:
				const cancelInvocationMessageInstance = new PrimHubCancelInvocationMessage();
				Object.assign(cancelInvocationMessageInstance, message);
				return PrimHubMessage.serialize(cancelInvocationMessageInstance);
			case signalR.MessageType.StreamItem:
				let streamItemMessage = <signalR.StreamItemMessage>message;
				const streamItemMessageInstance = new PrimHubStreamItemMessage();
				Object.assign(streamItemMessageInstance, message);
				return PrimHubMessage.serialize(streamItemMessageInstance);
			case signalR.MessageType.Completion:
				const completionMessageInstance = new PrimHubCompletionMessage();
				Object.assign(completionMessageInstance, message);
				return PrimHubMessage.serialize(completionMessageInstance);
			case signalR.MessageType.Ping:
				const pingMessageInstance = new PrimHubPingMessage();
				Object.assign(pingMessageInstance, message);
				return PrimHubMessage.serialize(pingMessageInstance);
			case signalR.MessageType.Close:
				const closeMessageInstance = new PrimHubCloseMessage();
				Object.assign(closeMessageInstance, message);
				return PrimHubMessage.serialize(closeMessageInstance);
			case signalR.MessageType.Ack:
				const ackMessageInstance = new PrimHubAckMessage();
				Object.assign(ackMessageInstance, message);
				return PrimHubMessage.serialize(ackMessageInstance);
			case signalR.MessageType.Sequence:
				const sequenceMessageInstance = new PrimHubSequenceMessage();
				Object.assign(sequenceMessageInstance, message);
				return PrimHubMessage.serialize(sequenceMessageInstance);
			default:
				throw new Error('Unsupported message type: ' + (message as any).type);
		}
	}

	public writeMessage(message: signalR.HubMessage): string | ArrayBuffer {
		// Get the message content bytes
		const messageContent = this.writeMessageImpl(message);
		const messageLength = messageContent.length;

		// Server expects 4-byte little-endian length prefix before each message
		const buffer = new ArrayBuffer(4 + messageLength);
		const result = new Uint8Array(buffer);
		const view = new DataView(buffer);
		view.setUint32(0, messageLength, true);
		result.set(messageContent, 4);
		return buffer;
	}
}

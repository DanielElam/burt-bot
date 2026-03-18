import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { MessageView } from "./MessageView.js";
import { InteractionModalData } from "./InteractionModalData.js";

export class InteractionResponse implements IGatewayEvent {
    interactionId: string | null;
    channelId: string | null;
    callbackType: number;
    message: MessageView | null;
    modalData: InteractionModalData | null;
    autocompleteChoicesJson: string | null;

    constructor() {
        this.interactionId = null;
        this.channelId = null;
        this.callbackType = 0;
        this.message = null;
        this.modalData = null;
        this.autocompleteChoicesJson = null;

    }

    static serialize(value: InteractionResponse | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: InteractionResponse | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(6);
        writer.writeString(value.interactionId);
        writer.writeString(value.channelId);
        writer.writeInt32(value.callbackType);
        MessageView.serializeCore(writer, value.message);
        InteractionModalData.serializeCore(writer, value.modalData);
        writer.writeString(value.autocompleteChoicesJson);

    }

    static serializeArray(value: (InteractionResponse | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (InteractionResponse | null)[] | null): void {
        writer.writeArray(value, (writer, x) => InteractionResponse.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): InteractionResponse | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): InteractionResponse | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new InteractionResponse();
        if (count == 6) {
            value.interactionId = reader.readString();
            value.channelId = reader.readString();
            value.callbackType = reader.readInt32();
            value.message = MessageView.deserializeCore(reader);
            value.modalData = InteractionModalData.deserializeCore(reader);
            value.autocompleteChoicesJson = reader.readString();

        }
        else if (count > 6) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.interactionId = reader.readString(); if (count == 1) return value;
            value.channelId = reader.readString(); if (count == 2) return value;
            value.callbackType = reader.readInt32(); if (count == 3) return value;
            value.message = MessageView.deserializeCore(reader); if (count == 4) return value;
            value.modalData = InteractionModalData.deserializeCore(reader); if (count == 5) return value;
            value.autocompleteChoicesJson = reader.readString(); if (count == 6) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (InteractionResponse | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (InteractionResponse | null)[] | null {
        return reader.readArray(reader => InteractionResponse.deserializeCore(reader));
    }
}

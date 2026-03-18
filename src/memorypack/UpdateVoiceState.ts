import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { ClientVoiceFlags } from "./ClientVoiceFlags.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { VoiceStateView } from "./VoiceStateView.js";

export class UpdateVoiceState implements IGatewayEvent {
    voiceState: VoiceStateView | null;
    preferredRegions: (string | null)[] | null;
    flags: number | null;
    requestId: string | null;

    constructor() {
        this.voiceState = null;
        this.preferredRegions = null;
        this.flags = null;
        this.requestId = null;

    }

    static serialize(value: UpdateVoiceState | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: UpdateVoiceState | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(4);
        VoiceStateView.serializeCore(writer, value.voiceState);
        writer.writeArray(value.preferredRegions, (writer, x) => writer.writeString(x));
        writer.writeNullableInt32(value.flags);
        writer.writeString(value.requestId);

    }

    static serializeArray(value: (UpdateVoiceState | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (UpdateVoiceState | null)[] | null): void {
        writer.writeArray(value, (writer, x) => UpdateVoiceState.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): UpdateVoiceState | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): UpdateVoiceState | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new UpdateVoiceState();
        if (count == 4) {
            value.voiceState = VoiceStateView.deserializeCore(reader);
            value.preferredRegions = reader.readArray(reader => reader.readString());
            value.flags = reader.readNullableInt32();
            value.requestId = reader.readString();

        }
        else if (count > 4) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.voiceState = VoiceStateView.deserializeCore(reader); if (count == 1) return value;
            value.preferredRegions = reader.readArray(reader => reader.readString()); if (count == 2) return value;
            value.flags = reader.readNullableInt32(); if (count == 3) return value;
            value.requestId = reader.readString(); if (count == 4) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (UpdateVoiceState | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (UpdateVoiceState | null)[] | null {
        return reader.readArray(reader => UpdateVoiceState.deserializeCore(reader));
    }
}

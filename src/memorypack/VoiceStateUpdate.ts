import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";
import { VoiceStateView } from "./VoiceStateView.js";

export class VoiceStateUpdate implements IGatewayEvent {
    voiceState: VoiceStateView | null;

    constructor() {
        this.voiceState = null;

    }

    static serialize(value: VoiceStateUpdate | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: VoiceStateUpdate | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(1);
        VoiceStateView.serializeCore(writer, value.voiceState);

    }

    static serializeArray(value: (VoiceStateUpdate | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (VoiceStateUpdate | null)[] | null): void {
        writer.writeArray(value, (writer, x) => VoiceStateUpdate.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): VoiceStateUpdate | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): VoiceStateUpdate | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new VoiceStateUpdate();
        if (count == 1) {
            value.voiceState = VoiceStateView.deserializeCore(reader);

        }
        else if (count > 1) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.voiceState = VoiceStateView.deserializeCore(reader); if (count == 1) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (VoiceStateUpdate | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (VoiceStateUpdate | null)[] | null {
        return reader.readArray(reader => VoiceStateUpdate.deserializeCore(reader));
    }
}

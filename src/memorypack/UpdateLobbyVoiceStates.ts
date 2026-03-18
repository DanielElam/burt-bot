import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { IGatewayEvent } from "./IGatewayEvent.js";

export class UpdateLobbyVoiceStates implements IGatewayEvent {

    constructor() {

    }

    static serialize(value: UpdateLobbyVoiceStates | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: UpdateLobbyVoiceStates | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(0);

    }

    static serializeArray(value: (UpdateLobbyVoiceStates | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (UpdateLobbyVoiceStates | null)[] | null): void {
        writer.writeArray(value, (writer, x) => UpdateLobbyVoiceStates.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): UpdateLobbyVoiceStates | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): UpdateLobbyVoiceStates | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new UpdateLobbyVoiceStates();
        if (count == 0) {

        }
        else if (count > 0) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (UpdateLobbyVoiceStates | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (UpdateLobbyVoiceStates | null)[] | null {
        return reader.readArray(reader => UpdateLobbyVoiceStates.deserializeCore(reader));
    }
}

import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { TeamCreateSessionStatus } from "./TeamCreateSessionStatus.js";

export class TeamCreateTicketView {
    token: string | null;
    enetAddress: string | null;
    enetPort: number;
    placeId: string | null;
    expiresAt: Date;
    status: TeamCreateSessionStatus;

    constructor() {
        this.token = null;
        this.enetAddress = null;
        this.enetPort = 0;
        this.placeId = null;
        this.expiresAt = new Date(0);
        this.status = 0;

    }

    static serialize(value: TeamCreateTicketView | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: TeamCreateTicketView | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(6);
        writer.writeString(value.token);
        writer.writeString(value.enetAddress);
        writer.writeInt32(value.enetPort);
        writer.writeString(value.placeId);
        writer.writeDate(value.expiresAt);
        writer.writeInt32(value.status);

    }

    static serializeArray(value: (TeamCreateTicketView | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (TeamCreateTicketView | null)[] | null): void {
        writer.writeArray(value, (writer, x) => TeamCreateTicketView.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): TeamCreateTicketView | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): TeamCreateTicketView | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new TeamCreateTicketView();
        if (count == 6) {
            value.token = reader.readString();
            value.enetAddress = reader.readString();
            value.enetPort = reader.readInt32();
            value.placeId = reader.readString();
            value.expiresAt = reader.readDate();
            value.status = reader.readInt32();

        }
        else if (count > 6) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.token = reader.readString(); if (count == 1) return value;
            value.enetAddress = reader.readString(); if (count == 2) return value;
            value.enetPort = reader.readInt32(); if (count == 3) return value;
            value.placeId = reader.readString(); if (count == 4) return value;
            value.expiresAt = reader.readDate(); if (count == 5) return value;
            value.status = reader.readInt32(); if (count == 6) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (TeamCreateTicketView | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (TeamCreateTicketView | null)[] | null {
        return reader.readArray(reader => TeamCreateTicketView.deserializeCore(reader));
    }
}

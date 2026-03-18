import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { FillStyle } from "./FillStyle.js";
import { StrokeStyle } from "./StrokeStyle.js";
import { Arrowhead } from "./Arrowhead.js";
import { ExcalidrawElement } from "./ExcalidrawElement.js";
import { Roundness } from "./Roundness.js";
import { BoundElement } from "./BoundElement.js";
import { PointBinding } from "./PointBinding.js";

export class ExcalidrawArrowElement implements ExcalidrawElement {
    id: string | null;
    x: number;
    y: number;
    strokeColor: number;
    backgroundColor: number;
    fillStyle: FillStyle;
    strokeWidth: number;
    strokeStyle: StrokeStyle;
    roundness: Roundness | null;
    roughness: number;
    opacity: number;
    width: number;
    height: number;
    angle: number;
    seed: number;
    version: number;
    versionNonce: number;
    index: string | null;
    isDeleted: boolean;
    groupIds: (string | null)[] | null;
    frameId: string | null;
    boundElements: (BoundElement | null)[] | null;
    updated: bigint;
    link: string | null;
    locked: boolean;
    customData: string | null;
    userId: string | null;
    points: (number[] | null)[] | null;
    lastCommittedPoint: number[] | null;
    startBinding: PointBinding | null;
    endBinding: PointBinding | null;
    startArrowhead: number | null;
    endArrowhead: number | null;
    elbowed: boolean;

    constructor() {
        this.id = null;
        this.x = 0;
        this.y = 0;
        this.strokeColor = 0;
        this.backgroundColor = 0;
        this.fillStyle = 0;
        this.strokeWidth = 0;
        this.strokeStyle = 0;
        this.roundness = null;
        this.roughness = 0;
        this.opacity = 0;
        this.width = 0;
        this.height = 0;
        this.angle = 0;
        this.seed = 0;
        this.version = 0;
        this.versionNonce = 0;
        this.index = null;
        this.isDeleted = false;
        this.groupIds = null;
        this.frameId = null;
        this.boundElements = null;
        this.updated = 0n;
        this.link = null;
        this.locked = false;
        this.customData = null;
        this.userId = null;
        this.points = null;
        this.lastCommittedPoint = null;
        this.startBinding = null;
        this.endBinding = null;
        this.startArrowhead = null;
        this.endArrowhead = null;
        this.elbowed = false;

    }

    static serialize(value: ExcalidrawArrowElement | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ExcalidrawArrowElement | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(34);
        writer.writeString(value.id);
        writer.writeFloat32(value.x);
        writer.writeFloat32(value.y);
        writer.writeInt32(value.strokeColor);
        writer.writeInt32(value.backgroundColor);
        writer.writeInt32(value.fillStyle);
        writer.writeFloat32(value.strokeWidth);
        writer.writeInt32(value.strokeStyle);
        Roundness.serializeCore(writer, value.roundness);
        writer.writeFloat32(value.roughness);
        writer.writeFloat32(value.opacity);
        writer.writeFloat32(value.width);
        writer.writeFloat32(value.height);
        writer.writeFloat32(value.angle);
        writer.writeInt32(value.seed);
        writer.writeInt32(value.version);
        writer.writeInt32(value.versionNonce);
        writer.writeString(value.index);
        writer.writeBoolean(value.isDeleted);
        writer.writeArray(value.groupIds, (writer, x) => writer.writeString(x));
        writer.writeString(value.frameId);
        writer.writeArray(value.boundElements, (writer, x) => BoundElement.serializeCore(writer, x));
        writer.writeInt64(value.updated);
        writer.writeString(value.link);
        writer.writeBoolean(value.locked);
        writer.writeString(value.customData);
        writer.writeString(value.userId);
        writer.writeArray(value.points, (writer, x) => writer.writeArray(x, (writer, x) => writer.writeFloat32(x)));
        writer.writeArray(value.lastCommittedPoint, (writer, x) => writer.writeFloat32(x));
        PointBinding.serializeCore(writer, value.startBinding);
        PointBinding.serializeCore(writer, value.endBinding);
        writer.writeNullableInt32(value.startArrowhead);
        writer.writeNullableInt32(value.endArrowhead);
        writer.writeBoolean(value.elbowed);

    }

    static serializeArray(value: (ExcalidrawArrowElement | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ExcalidrawArrowElement | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ExcalidrawArrowElement.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ExcalidrawArrowElement | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ExcalidrawArrowElement | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ExcalidrawArrowElement();
        if (count == 34) {
            value.id = reader.readString();
            value.x = reader.readFloat32();
            value.y = reader.readFloat32();
            value.strokeColor = reader.readInt32();
            value.backgroundColor = reader.readInt32();
            value.fillStyle = reader.readInt32();
            value.strokeWidth = reader.readFloat32();
            value.strokeStyle = reader.readInt32();
            value.roundness = Roundness.deserializeCore(reader);
            value.roughness = reader.readFloat32();
            value.opacity = reader.readFloat32();
            value.width = reader.readFloat32();
            value.height = reader.readFloat32();
            value.angle = reader.readFloat32();
            value.seed = reader.readInt32();
            value.version = reader.readInt32();
            value.versionNonce = reader.readInt32();
            value.index = reader.readString();
            value.isDeleted = reader.readBoolean();
            value.groupIds = reader.readArray(reader => reader.readString());
            value.frameId = reader.readString();
            value.boundElements = reader.readArray(reader => BoundElement.deserializeCore(reader));
            value.updated = reader.readInt64();
            value.link = reader.readString();
            value.locked = reader.readBoolean();
            value.customData = reader.readString();
            value.userId = reader.readString();
            value.points = reader.readArray(reader => reader.readArray(reader => reader.readFloat32()));
            value.lastCommittedPoint = reader.readArray(reader => reader.readFloat32());
            value.startBinding = PointBinding.deserializeCore(reader);
            value.endBinding = PointBinding.deserializeCore(reader);
            value.startArrowhead = reader.readNullableInt32();
            value.endArrowhead = reader.readNullableInt32();
            value.elbowed = reader.readBoolean();

        }
        else if (count > 34) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.id = reader.readString(); if (count == 1) return value;
            value.x = reader.readFloat32(); if (count == 2) return value;
            value.y = reader.readFloat32(); if (count == 3) return value;
            value.strokeColor = reader.readInt32(); if (count == 4) return value;
            value.backgroundColor = reader.readInt32(); if (count == 5) return value;
            value.fillStyle = reader.readInt32(); if (count == 6) return value;
            value.strokeWidth = reader.readFloat32(); if (count == 7) return value;
            value.strokeStyle = reader.readInt32(); if (count == 8) return value;
            value.roundness = Roundness.deserializeCore(reader); if (count == 9) return value;
            value.roughness = reader.readFloat32(); if (count == 10) return value;
            value.opacity = reader.readFloat32(); if (count == 11) return value;
            value.width = reader.readFloat32(); if (count == 12) return value;
            value.height = reader.readFloat32(); if (count == 13) return value;
            value.angle = reader.readFloat32(); if (count == 14) return value;
            value.seed = reader.readInt32(); if (count == 15) return value;
            value.version = reader.readInt32(); if (count == 16) return value;
            value.versionNonce = reader.readInt32(); if (count == 17) return value;
            value.index = reader.readString(); if (count == 18) return value;
            value.isDeleted = reader.readBoolean(); if (count == 19) return value;
            value.groupIds = reader.readArray(reader => reader.readString()); if (count == 20) return value;
            value.frameId = reader.readString(); if (count == 21) return value;
            value.boundElements = reader.readArray(reader => BoundElement.deserializeCore(reader)); if (count == 22) return value;
            value.updated = reader.readInt64(); if (count == 23) return value;
            value.link = reader.readString(); if (count == 24) return value;
            value.locked = reader.readBoolean(); if (count == 25) return value;
            value.customData = reader.readString(); if (count == 26) return value;
            value.userId = reader.readString(); if (count == 27) return value;
            value.points = reader.readArray(reader => reader.readArray(reader => reader.readFloat32())); if (count == 28) return value;
            value.lastCommittedPoint = reader.readArray(reader => reader.readFloat32()); if (count == 29) return value;
            value.startBinding = PointBinding.deserializeCore(reader); if (count == 30) return value;
            value.endBinding = PointBinding.deserializeCore(reader); if (count == 31) return value;
            value.startArrowhead = reader.readNullableInt32(); if (count == 32) return value;
            value.endArrowhead = reader.readNullableInt32(); if (count == 33) return value;
            value.elbowed = reader.readBoolean(); if (count == 34) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ExcalidrawArrowElement | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ExcalidrawArrowElement | null)[] | null {
        return reader.readArray(reader => ExcalidrawArrowElement.deserializeCore(reader));
    }
}

import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { FillStyle } from "./FillStyle.js";
import { StrokeStyle } from "./StrokeStyle.js";
import { FontFamily } from "./FontFamily.js";
import { TextAlign } from "./TextAlign.js";
import { VerticalAlign } from "./VerticalAlign.js";
import { ExcalidrawElement } from "./ExcalidrawElement.js";
import { Roundness } from "./Roundness.js";
import { BoundElement } from "./BoundElement.js";

export class ExcalidrawTextElement implements ExcalidrawElement {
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
    fontSize: number;
    fontFamily: FontFamily;
    text: string | null;
    textAlign: TextAlign;
    verticalAlign: VerticalAlign;
    containerId: string | null;
    originalText: string | null;
    autoResize: boolean;
    lineHeight: number;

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
        this.fontSize = 0;
        this.fontFamily = 0;
        this.text = null;
        this.textAlign = 0;
        this.verticalAlign = 0;
        this.containerId = null;
        this.originalText = null;
        this.autoResize = false;
        this.lineHeight = 0;

    }

    static serialize(value: ExcalidrawTextElement | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ExcalidrawTextElement | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(36);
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
        writer.writeFloat32(value.fontSize);
        writer.writeInt32(value.fontFamily);
        writer.writeString(value.text);
        writer.writeInt32(value.textAlign);
        writer.writeInt32(value.verticalAlign);
        writer.writeString(value.containerId);
        writer.writeString(value.originalText);
        writer.writeBoolean(value.autoResize);
        writer.writeFloat32(value.lineHeight);

    }

    static serializeArray(value: (ExcalidrawTextElement | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ExcalidrawTextElement | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ExcalidrawTextElement.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ExcalidrawTextElement | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ExcalidrawTextElement | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ExcalidrawTextElement();
        if (count == 36) {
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
            value.fontSize = reader.readFloat32();
            value.fontFamily = reader.readInt32();
            value.text = reader.readString();
            value.textAlign = reader.readInt32();
            value.verticalAlign = reader.readInt32();
            value.containerId = reader.readString();
            value.originalText = reader.readString();
            value.autoResize = reader.readBoolean();
            value.lineHeight = reader.readFloat32();

        }
        else if (count > 36) {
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
            value.fontSize = reader.readFloat32(); if (count == 28) return value;
            value.fontFamily = reader.readInt32(); if (count == 29) return value;
            value.text = reader.readString(); if (count == 30) return value;
            value.textAlign = reader.readInt32(); if (count == 31) return value;
            value.verticalAlign = reader.readInt32(); if (count == 32) return value;
            value.containerId = reader.readString(); if (count == 33) return value;
            value.originalText = reader.readString(); if (count == 34) return value;
            value.autoResize = reader.readBoolean(); if (count == 35) return value;
            value.lineHeight = reader.readFloat32(); if (count == 36) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ExcalidrawTextElement | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ExcalidrawTextElement | null)[] | null {
        return reader.readArray(reader => ExcalidrawTextElement.deserializeCore(reader));
    }
}

import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { FillStyle } from "./FillStyle.js";
import { StrokeStyle } from "./StrokeStyle.js";
import { Roundness } from "./Roundness.js";
import { BoundElement } from "./BoundElement.js";

import { ExcalidrawSelectionElement } from "./ExcalidrawSelectionElement.js"; 
import { ExcalidrawRectangleElement } from "./ExcalidrawRectangleElement.js"; 
import { ExcalidrawDiamondElement } from "./ExcalidrawDiamondElement.js"; 
import { ExcalidrawEllipseElement } from "./ExcalidrawEllipseElement.js"; 
import { ExcalidrawTextElement } from "./ExcalidrawTextElement.js"; 
import { ExcalidrawLinearElement } from "./ExcalidrawLinearElement.js"; 
import { ExcalidrawArrowElement } from "./ExcalidrawArrowElement.js"; 
import { ExcalidrawFreeDrawElement } from "./ExcalidrawFreeDrawElement.js"; 
import { ExcalidrawImageElement } from "./ExcalidrawImageElement.js"; 
import { ExcalidrawFrameElement } from "./ExcalidrawFrameElement.js"; 
import { ExcalidrawMagicFrameElement } from "./ExcalidrawMagicFrameElement.js"; 
import { ExcalidrawIframeElement } from "./ExcalidrawIframeElement.js"; 
import { ExcalidrawEmbeddableElement } from "./ExcalidrawEmbeddableElement.js"; 

export abstract class ExcalidrawElement {
    static serialize(value: ExcalidrawElement | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ExcalidrawElement | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }
        else if (value instanceof ExcalidrawSelectionElement) {
            writer.writeUnionHeader(0);
            ExcalidrawSelectionElement.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ExcalidrawRectangleElement) {
            writer.writeUnionHeader(1);
            ExcalidrawRectangleElement.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ExcalidrawDiamondElement) {
            writer.writeUnionHeader(2);
            ExcalidrawDiamondElement.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ExcalidrawEllipseElement) {
            writer.writeUnionHeader(3);
            ExcalidrawEllipseElement.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ExcalidrawTextElement) {
            writer.writeUnionHeader(4);
            ExcalidrawTextElement.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ExcalidrawLinearElement) {
            writer.writeUnionHeader(5);
            ExcalidrawLinearElement.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ExcalidrawArrowElement) {
            writer.writeUnionHeader(6);
            ExcalidrawArrowElement.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ExcalidrawFreeDrawElement) {
            writer.writeUnionHeader(7);
            ExcalidrawFreeDrawElement.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ExcalidrawImageElement) {
            writer.writeUnionHeader(8);
            ExcalidrawImageElement.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ExcalidrawFrameElement) {
            writer.writeUnionHeader(9);
            ExcalidrawFrameElement.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ExcalidrawMagicFrameElement) {
            writer.writeUnionHeader(10);
            ExcalidrawMagicFrameElement.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ExcalidrawIframeElement) {
            writer.writeUnionHeader(11);
            ExcalidrawIframeElement.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ExcalidrawEmbeddableElement) {
            writer.writeUnionHeader(12);
            ExcalidrawEmbeddableElement.serializeCore(writer, value);
            return;
        }

        else {
            throw new Error("Concrete type is not in MemoryPackUnion");
        }
    }

    static serializeArray(value: ExcalidrawElement[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: ExcalidrawElement[] | null): void {
        writer.writeArray(value, (writer, x) => ExcalidrawElement.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ExcalidrawElement | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ExcalidrawElement | null {
        const [ok, tag] = reader.tryReadUnionHeader();
        if (!ok) {
            return null;
        }

        switch (tag) {
            case 0:
                return ExcalidrawSelectionElement.deserializeCore(reader);
            case 1:
                return ExcalidrawRectangleElement.deserializeCore(reader);
            case 2:
                return ExcalidrawDiamondElement.deserializeCore(reader);
            case 3:
                return ExcalidrawEllipseElement.deserializeCore(reader);
            case 4:
                return ExcalidrawTextElement.deserializeCore(reader);
            case 5:
                return ExcalidrawLinearElement.deserializeCore(reader);
            case 6:
                return ExcalidrawArrowElement.deserializeCore(reader);
            case 7:
                return ExcalidrawFreeDrawElement.deserializeCore(reader);
            case 8:
                return ExcalidrawImageElement.deserializeCore(reader);
            case 9:
                return ExcalidrawFrameElement.deserializeCore(reader);
            case 10:
                return ExcalidrawMagicFrameElement.deserializeCore(reader);
            case 11:
                return ExcalidrawIframeElement.deserializeCore(reader);
            case 12:
                return ExcalidrawEmbeddableElement.deserializeCore(reader);

            default:
                throw new Error("Tag is not found in this MemoryPackUnion");
        }
    }

    static deserializeArray(buffer: ArrayBuffer): (ExcalidrawElement | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ExcalidrawElement | null)[] | null {
        return reader.readArray(reader => ExcalidrawElement.deserializeCore(reader));
    }
}

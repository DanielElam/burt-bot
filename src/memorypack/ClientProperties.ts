import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";
import { OperatingSystem } from "./OperatingSystem.js";
import { BrowserType } from "./BrowserType.js";
import { ClientEventSource } from "./ClientEventSource.js";
import { ClientAppState } from "./ClientAppState.js";
import { GpuVendor } from "./GpuVendor.js";
import { ReleaseChannel } from "./ReleaseChannel.js";
import { SearchEngine } from "./SearchEngine.js";

export class ClientProperties {
    os: OperatingSystem;
    osVersion: string | null;
    osSDKVersion: string | null;
    osArchitecture: string | null;
    appArchitecture: string | null;
    browser: BrowserType;
    browserUserAgent: string | null;
    browserVersion: string | null;
    clientBuildNumber: number;
    nativeBuildNumber: number | null;
    clientVersion: string | null;
    clientEventSource: number | null;
    clientAppState: number | null;
    clientLaunchId: string | null;
    clientHeartbeatSessionId: string | null;
    gpuVendor: number | null;
    gpuModel: string | null;
    gpuDriverVersion: string | null;
    releaseChannel: ReleaseChannel;
    systemLocale: string | null;
    device: string | null;
    deviceVendorId: string | null;
    linuxWindowManager: string | null;
    linuxDistro: string | null;
    referrer: string | null;
    referrerCurrent: string | null;
    referrerDomain: string | null;
    referringDomainCurrent: string | null;
    searchEngine: number | null;
    searchEngineCurrent: number | null;
    mpKeyword: string | null;
    mpKeywordCurrent: string | null;
    utmCampaign: string | null;
    utmCampaignCurrent: string | null;
    utmContent: string | null;
    utmContentCurrent: string | null;
    utmMedium: string | null;
    utmMediumCurrent: string | null;
    utmSource: string | null;
    utmSourceCurrent: string | null;
    utmTerm: string | null;
    utmTermCurrent: string | null;
    isFastConnect: boolean;
    additionalData: Map<string | null, string | null> | null;

    constructor() {
        this.os = 0;
        this.osVersion = null;
        this.osSDKVersion = null;
        this.osArchitecture = null;
        this.appArchitecture = null;
        this.browser = 0;
        this.browserUserAgent = null;
        this.browserVersion = null;
        this.clientBuildNumber = 0;
        this.nativeBuildNumber = null;
        this.clientVersion = null;
        this.clientEventSource = null;
        this.clientAppState = null;
        this.clientLaunchId = null;
        this.clientHeartbeatSessionId = null;
        this.gpuVendor = null;
        this.gpuModel = null;
        this.gpuDriverVersion = null;
        this.releaseChannel = 0;
        this.systemLocale = null;
        this.device = null;
        this.deviceVendorId = null;
        this.linuxWindowManager = null;
        this.linuxDistro = null;
        this.referrer = null;
        this.referrerCurrent = null;
        this.referrerDomain = null;
        this.referringDomainCurrent = null;
        this.searchEngine = null;
        this.searchEngineCurrent = null;
        this.mpKeyword = null;
        this.mpKeywordCurrent = null;
        this.utmCampaign = null;
        this.utmCampaignCurrent = null;
        this.utmContent = null;
        this.utmContentCurrent = null;
        this.utmMedium = null;
        this.utmMediumCurrent = null;
        this.utmSource = null;
        this.utmSourceCurrent = null;
        this.utmTerm = null;
        this.utmTermCurrent = null;
        this.isFastConnect = false;
        this.additionalData = null;

    }

    static serialize(value: ClientProperties | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: ClientProperties | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }

        writer.writeObjectHeader(44);
        writer.writeInt32(value.os);
        writer.writeString(value.osVersion);
        writer.writeString(value.osSDKVersion);
        writer.writeString(value.osArchitecture);
        writer.writeString(value.appArchitecture);
        writer.writeInt32(value.browser);
        writer.writeString(value.browserUserAgent);
        writer.writeString(value.browserVersion);
        writer.writeInt32(value.clientBuildNumber);
        writer.writeNullableInt32(value.nativeBuildNumber);
        writer.writeString(value.clientVersion);
        writer.writeNullableInt32(value.clientEventSource);
        writer.writeNullableInt32(value.clientAppState);
        writer.writeString(value.clientLaunchId);
        writer.writeString(value.clientHeartbeatSessionId);
        writer.writeNullableInt32(value.gpuVendor);
        writer.writeString(value.gpuModel);
        writer.writeString(value.gpuDriverVersion);
        writer.writeInt32(value.releaseChannel);
        writer.writeString(value.systemLocale);
        writer.writeString(value.device);
        writer.writeString(value.deviceVendorId);
        writer.writeString(value.linuxWindowManager);
        writer.writeString(value.linuxDistro);
        writer.writeString(value.referrer);
        writer.writeString(value.referrerCurrent);
        writer.writeString(value.referrerDomain);
        writer.writeString(value.referringDomainCurrent);
        writer.writeNullableInt32(value.searchEngine);
        writer.writeNullableInt32(value.searchEngineCurrent);
        writer.writeString(value.mpKeyword);
        writer.writeString(value.mpKeywordCurrent);
        writer.writeString(value.utmCampaign);
        writer.writeString(value.utmCampaignCurrent);
        writer.writeString(value.utmContent);
        writer.writeString(value.utmContentCurrent);
        writer.writeString(value.utmMedium);
        writer.writeString(value.utmMediumCurrent);
        writer.writeString(value.utmSource);
        writer.writeString(value.utmSourceCurrent);
        writer.writeString(value.utmTerm);
        writer.writeString(value.utmTermCurrent);
        writer.writeBoolean(value.isFastConnect);
        writer.writeMap(value.additionalData, (writer, x) => writer.writeString(x), (writer, x) => writer.writeString(x));

    }

    static serializeArray(value: (ClientProperties | null)[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: (ClientProperties | null)[] | null): void {
        writer.writeArray(value, (writer, x) => ClientProperties.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): ClientProperties | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): ClientProperties | null {
        const [ok, count] = reader.tryReadObjectHeader();
        if (!ok) {
            return null;
        }

        const value = new ClientProperties();
        if (count == 44) {
            value.os = reader.readInt32();
            value.osVersion = reader.readString();
            value.osSDKVersion = reader.readString();
            value.osArchitecture = reader.readString();
            value.appArchitecture = reader.readString();
            value.browser = reader.readInt32();
            value.browserUserAgent = reader.readString();
            value.browserVersion = reader.readString();
            value.clientBuildNumber = reader.readInt32();
            value.nativeBuildNumber = reader.readNullableInt32();
            value.clientVersion = reader.readString();
            value.clientEventSource = reader.readNullableInt32();
            value.clientAppState = reader.readNullableInt32();
            value.clientLaunchId = reader.readString();
            value.clientHeartbeatSessionId = reader.readString();
            value.gpuVendor = reader.readNullableInt32();
            value.gpuModel = reader.readString();
            value.gpuDriverVersion = reader.readString();
            value.releaseChannel = reader.readInt32();
            value.systemLocale = reader.readString();
            value.device = reader.readString();
            value.deviceVendorId = reader.readString();
            value.linuxWindowManager = reader.readString();
            value.linuxDistro = reader.readString();
            value.referrer = reader.readString();
            value.referrerCurrent = reader.readString();
            value.referrerDomain = reader.readString();
            value.referringDomainCurrent = reader.readString();
            value.searchEngine = reader.readNullableInt32();
            value.searchEngineCurrent = reader.readNullableInt32();
            value.mpKeyword = reader.readString();
            value.mpKeywordCurrent = reader.readString();
            value.utmCampaign = reader.readString();
            value.utmCampaignCurrent = reader.readString();
            value.utmContent = reader.readString();
            value.utmContentCurrent = reader.readString();
            value.utmMedium = reader.readString();
            value.utmMediumCurrent = reader.readString();
            value.utmSource = reader.readString();
            value.utmSourceCurrent = reader.readString();
            value.utmTerm = reader.readString();
            value.utmTermCurrent = reader.readString();
            value.isFastConnect = reader.readBoolean();
            value.additionalData = reader.readMap(reader => reader.readString(), reader => reader.readString());

        }
        else if (count > 44) {
            throw new Error("Current object's property count is larger than type schema, can't deserialize about versioning.");
        }
        else {
            if (count == 0) return value;
            value.os = reader.readInt32(); if (count == 1) return value;
            value.osVersion = reader.readString(); if (count == 2) return value;
            value.osSDKVersion = reader.readString(); if (count == 3) return value;
            value.osArchitecture = reader.readString(); if (count == 4) return value;
            value.appArchitecture = reader.readString(); if (count == 5) return value;
            value.browser = reader.readInt32(); if (count == 6) return value;
            value.browserUserAgent = reader.readString(); if (count == 7) return value;
            value.browserVersion = reader.readString(); if (count == 8) return value;
            value.clientBuildNumber = reader.readInt32(); if (count == 9) return value;
            value.nativeBuildNumber = reader.readNullableInt32(); if (count == 10) return value;
            value.clientVersion = reader.readString(); if (count == 11) return value;
            value.clientEventSource = reader.readNullableInt32(); if (count == 12) return value;
            value.clientAppState = reader.readNullableInt32(); if (count == 13) return value;
            value.clientLaunchId = reader.readString(); if (count == 14) return value;
            value.clientHeartbeatSessionId = reader.readString(); if (count == 15) return value;
            value.gpuVendor = reader.readNullableInt32(); if (count == 16) return value;
            value.gpuModel = reader.readString(); if (count == 17) return value;
            value.gpuDriverVersion = reader.readString(); if (count == 18) return value;
            value.releaseChannel = reader.readInt32(); if (count == 19) return value;
            value.systemLocale = reader.readString(); if (count == 20) return value;
            value.device = reader.readString(); if (count == 21) return value;
            value.deviceVendorId = reader.readString(); if (count == 22) return value;
            value.linuxWindowManager = reader.readString(); if (count == 23) return value;
            value.linuxDistro = reader.readString(); if (count == 24) return value;
            value.referrer = reader.readString(); if (count == 25) return value;
            value.referrerCurrent = reader.readString(); if (count == 26) return value;
            value.referrerDomain = reader.readString(); if (count == 27) return value;
            value.referringDomainCurrent = reader.readString(); if (count == 28) return value;
            value.searchEngine = reader.readNullableInt32(); if (count == 29) return value;
            value.searchEngineCurrent = reader.readNullableInt32(); if (count == 30) return value;
            value.mpKeyword = reader.readString(); if (count == 31) return value;
            value.mpKeywordCurrent = reader.readString(); if (count == 32) return value;
            value.utmCampaign = reader.readString(); if (count == 33) return value;
            value.utmCampaignCurrent = reader.readString(); if (count == 34) return value;
            value.utmContent = reader.readString(); if (count == 35) return value;
            value.utmContentCurrent = reader.readString(); if (count == 36) return value;
            value.utmMedium = reader.readString(); if (count == 37) return value;
            value.utmMediumCurrent = reader.readString(); if (count == 38) return value;
            value.utmSource = reader.readString(); if (count == 39) return value;
            value.utmSourceCurrent = reader.readString(); if (count == 40) return value;
            value.utmTerm = reader.readString(); if (count == 41) return value;
            value.utmTermCurrent = reader.readString(); if (count == 42) return value;
            value.isFastConnect = reader.readBoolean(); if (count == 43) return value;
            value.additionalData = reader.readMap(reader => reader.readString(), reader => reader.readString()); if (count == 44) return value;

        }
        return value;
    }

    static deserializeArray(buffer: ArrayBuffer): (ClientProperties | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (ClientProperties | null)[] | null {
        return reader.readArray(reader => ClientProperties.deserializeCore(reader));
    }
}

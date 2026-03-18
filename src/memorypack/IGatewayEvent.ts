import { MemoryPackWriter } from "./MemoryPackWriter.js";
import { MemoryPackReader } from "./MemoryPackReader.js";

import { Identify } from "./Identify.js"; 
import { UpdatePresence } from "./UpdatePresence.js"; 
import { UpdateVoiceState } from "./UpdateVoiceState.js"; 
import { UpdateLobbyVoiceStates } from "./UpdateLobbyVoiceStates.js"; 
import { UpdateClanSubscriptions } from "./UpdateClanSubscriptions.js"; 
import { ModifyUserClanSettings } from "./ModifyUserClanSettings.js"; 
import { FollowUser } from "./FollowUser.js"; 
import { UnfollowUser } from "./UnfollowUser.js"; 
import { SendFriendRequest } from "./SendFriendRequest.js"; 
import { BlockUser } from "./BlockUser.js"; 
import { UnblockUser } from "./UnblockUser.js"; 
import { UnfriendUser } from "./UnfriendUser.js"; 
import { ModifyClanListOrder } from "./ModifyClanListOrder.js"; 
import { SetFavouriteGif } from "./SetFavouriteGif.js"; 
import { SendTyping } from "./SendTyping.js"; 
import { ServerMuteMember } from "./ServerMuteMember.js"; 
import { ServerDeafenMember } from "./ServerDeafenMember.js"; 
import { VoiceMoveMember } from "./VoiceMoveMember.js"; 
import { DeclineCall } from "./DeclineCall.js"; 
import { UpdateSelfVoiceState } from "./UpdateSelfVoiceState.js"; 
import { SetActiveChannel } from "./SetActiveChannel.js"; 
import { ModifyNotificationSettings } from "./ModifyNotificationSettings.js"; 
import { ModifyPrivacySettings } from "./ModifyPrivacySettings.js"; 
import { ModifyActivityPrivacySettings } from "./ModifyActivityPrivacySettings.js"; 
import { IgnoreUser } from "./IgnoreUser.js"; 
import { UnignoreUser } from "./UnignoreUser.js"; 
import { UpdatePlaceSubscriptions } from "./UpdatePlaceSubscriptions.js"; 
import { UpdateCollectionSubscriptions } from "./UpdateCollectionSubscriptions.js"; 
import { LoungeBroadcastScene } from "./LoungeBroadcastScene.js"; 
import { GatewayTest } from "./GatewayTest.js"; 
import { MessageCreated } from "./MessageCreated.js"; 
import { MessageDeleted } from "./MessageDeleted.js"; 
import { ChannelUpdate } from "./ChannelUpdate.js"; 
import { VoiceServerUpdate } from "./VoiceServerUpdate.js"; 
import { UserSettingsUpdate } from "./UserSettingsUpdate.js"; 
import { RelationshipUpdate } from "./RelationshipUpdate.js"; 
import { PresenceUpdate } from "./PresenceUpdate.js"; 
import { FavouriteGifsUpdate } from "./FavouriteGifsUpdate.js"; 
import { VoiceStateUpdate } from "./VoiceStateUpdate.js"; 
import { ChannelDeleted } from "./ChannelDeleted.js"; 
import { MessageFlagsUpdated } from "./MessageFlagsUpdated.js"; 
import { UserProfileUpdate } from "./UserProfileUpdate.js"; 
import { ClanMemberRemoved } from "./ClanMemberRemoved.js"; 
import { ClanMemberUpdated } from "./ClanMemberUpdated.js"; 
import { TypingStarted } from "./TypingStarted.js"; 
import { ClanRolesUpdated } from "./ClanRolesUpdated.js"; 
import { MessagePinUpdated } from "./MessagePinUpdated.js"; 
import { CallRing } from "./CallRing.js"; 
import { CallEnded } from "./CallEnded.js"; 
import { ClanInfoUpdated } from "./ClanInfoUpdated.js"; 
import { ClanDeleted } from "./ClanDeleted.js"; 
import { MessageUpdated } from "./MessageUpdated.js"; 
import { ChannelAcked } from "./ChannelAcked.js"; 
import { MessageReactionAdded } from "./MessageReactionAdded.js"; 
import { MessageReactionRemoved } from "./MessageReactionRemoved.js"; 
import { CollectionItemAdded } from "./CollectionItemAdded.js"; 
import { CollectionItemRemoved } from "./CollectionItemRemoved.js"; 
import { CollectionMetadataUpdated } from "./CollectionMetadataUpdated.js"; 
import { CollectionLiked } from "./CollectionLiked.js"; 
import { CollectionCommentAdded } from "./CollectionCommentAdded.js"; 
import { CollectionFollowed } from "./CollectionFollowed.js"; 
import { CollectionCommentEdited } from "./CollectionCommentEdited.js"; 
import { CollectionCommentHidden } from "./CollectionCommentHidden.js"; 
import { CollectionCommentReactionUpdated } from "./CollectionCommentReactionUpdated.js"; 
import { ForumPostCreated } from "./ForumPostCreated.js"; 
import { ThreadDeleted } from "./ThreadDeleted.js"; 
import { ThreadUpdate } from "./ThreadUpdate.js"; 
import { ThreadListSync } from "./ThreadListSync.js"; 
import { ThreadMemberUpdate } from "./ThreadMemberUpdate.js"; 
import { ThreadMembersUpdated } from "./ThreadMembersUpdated.js"; 
import { InteractionCreate } from "./InteractionCreate.js"; 
import { InteractionResponse } from "./InteractionResponse.js"; 
import { ClanCreate } from "./ClanCreate.js"; 
import { LoungeInit } from "./LoungeInit.js"; 
import { LoungeSceneUpdate } from "./LoungeSceneUpdate.js"; 
import { LoungePresenceUpdate } from "./LoungePresenceUpdate.js"; 
import { WalletUpdate } from "./WalletUpdate.js"; 
import { TeamCreateSessionStarted } from "./TeamCreateSessionStarted.js"; 
import { TeamCreateSessionStopped } from "./TeamCreateSessionStopped.js"; 
import { TeamCreateEditorJoined } from "./TeamCreateEditorJoined.js"; 
import { TeamCreateEditorLeft } from "./TeamCreateEditorLeft.js"; 
import { VcIdentifyReq } from "./VcIdentifyReq.js"; 
import { VcSelectProtocolReq } from "./VcSelectProtocolReq.js"; 
import { VcConsumerScore } from "./VcConsumerScore.js"; 
import { VcProducerScore } from "./VcProducerScore.js"; 
import { VcIdentifyResp } from "./VcIdentifyResp.js"; 
import { VcSelectProtocolRes } from "./VcSelectProtocolRes.js"; 

export abstract class IGatewayEvent {
    static serialize(value: IGatewayEvent | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeCore(writer, value);
        return writer.toArray();
    }

    static serializeCore(writer: MemoryPackWriter, value: IGatewayEvent | null): void {
        if (value == null) {
            writer.writeNullObjectHeader();
            return;
        }
        else if (value instanceof Identify) {
            writer.writeUnionHeader(0);
            Identify.serializeCore(writer, value);
            return;
        }
        else if (value instanceof UpdatePresence) {
            writer.writeUnionHeader(1);
            UpdatePresence.serializeCore(writer, value);
            return;
        }
        else if (value instanceof UpdateVoiceState) {
            writer.writeUnionHeader(2);
            UpdateVoiceState.serializeCore(writer, value);
            return;
        }
        else if (value instanceof UpdateLobbyVoiceStates) {
            writer.writeUnionHeader(3);
            UpdateLobbyVoiceStates.serializeCore(writer, value);
            return;
        }
        else if (value instanceof UpdateClanSubscriptions) {
            writer.writeUnionHeader(4);
            UpdateClanSubscriptions.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ModifyUserClanSettings) {
            writer.writeUnionHeader(5);
            ModifyUserClanSettings.serializeCore(writer, value);
            return;
        }
        else if (value instanceof FollowUser) {
            writer.writeUnionHeader(6);
            FollowUser.serializeCore(writer, value);
            return;
        }
        else if (value instanceof UnfollowUser) {
            writer.writeUnionHeader(7);
            UnfollowUser.serializeCore(writer, value);
            return;
        }
        else if (value instanceof SendFriendRequest) {
            writer.writeUnionHeader(8);
            SendFriendRequest.serializeCore(writer, value);
            return;
        }
        else if (value instanceof BlockUser) {
            writer.writeUnionHeader(9);
            BlockUser.serializeCore(writer, value);
            return;
        }
        else if (value instanceof UnblockUser) {
            writer.writeUnionHeader(10);
            UnblockUser.serializeCore(writer, value);
            return;
        }
        else if (value instanceof UnfriendUser) {
            writer.writeUnionHeader(11);
            UnfriendUser.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ModifyClanListOrder) {
            writer.writeUnionHeader(12);
            ModifyClanListOrder.serializeCore(writer, value);
            return;
        }
        else if (value instanceof SetFavouriteGif) {
            writer.writeUnionHeader(13);
            SetFavouriteGif.serializeCore(writer, value);
            return;
        }
        else if (value instanceof SendTyping) {
            writer.writeUnionHeader(14);
            SendTyping.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ServerMuteMember) {
            writer.writeUnionHeader(15);
            ServerMuteMember.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ServerDeafenMember) {
            writer.writeUnionHeader(16);
            ServerDeafenMember.serializeCore(writer, value);
            return;
        }
        else if (value instanceof VoiceMoveMember) {
            writer.writeUnionHeader(17);
            VoiceMoveMember.serializeCore(writer, value);
            return;
        }
        else if (value instanceof DeclineCall) {
            writer.writeUnionHeader(18);
            DeclineCall.serializeCore(writer, value);
            return;
        }
        else if (value instanceof UpdateSelfVoiceState) {
            writer.writeUnionHeader(19);
            UpdateSelfVoiceState.serializeCore(writer, value);
            return;
        }
        else if (value instanceof SetActiveChannel) {
            writer.writeUnionHeader(20);
            SetActiveChannel.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ModifyNotificationSettings) {
            writer.writeUnionHeader(21);
            ModifyNotificationSettings.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ModifyPrivacySettings) {
            writer.writeUnionHeader(22);
            ModifyPrivacySettings.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ModifyActivityPrivacySettings) {
            writer.writeUnionHeader(23);
            ModifyActivityPrivacySettings.serializeCore(writer, value);
            return;
        }
        else if (value instanceof IgnoreUser) {
            writer.writeUnionHeader(24);
            IgnoreUser.serializeCore(writer, value);
            return;
        }
        else if (value instanceof UnignoreUser) {
            writer.writeUnionHeader(25);
            UnignoreUser.serializeCore(writer, value);
            return;
        }
        else if (value instanceof UpdatePlaceSubscriptions) {
            writer.writeUnionHeader(26);
            UpdatePlaceSubscriptions.serializeCore(writer, value);
            return;
        }
        else if (value instanceof UpdateCollectionSubscriptions) {
            writer.writeUnionHeader(27);
            UpdateCollectionSubscriptions.serializeCore(writer, value);
            return;
        }
        else if (value instanceof LoungeBroadcastScene) {
            writer.writeUnionHeader(50);
            LoungeBroadcastScene.serializeCore(writer, value);
            return;
        }
        else if (value instanceof GatewayTest) {
            writer.writeUnionHeader(100);
            GatewayTest.serializeCore(writer, value);
            return;
        }
        else if (value instanceof MessageCreated) {
            writer.writeUnionHeader(101);
            MessageCreated.serializeCore(writer, value);
            return;
        }
        else if (value instanceof MessageDeleted) {
            writer.writeUnionHeader(109);
            MessageDeleted.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ChannelUpdate) {
            writer.writeUnionHeader(102);
            ChannelUpdate.serializeCore(writer, value);
            return;
        }
        else if (value instanceof VoiceServerUpdate) {
            writer.writeUnionHeader(103);
            VoiceServerUpdate.serializeCore(writer, value);
            return;
        }
        else if (value instanceof UserSettingsUpdate) {
            writer.writeUnionHeader(104);
            UserSettingsUpdate.serializeCore(writer, value);
            return;
        }
        else if (value instanceof RelationshipUpdate) {
            writer.writeUnionHeader(105);
            RelationshipUpdate.serializeCore(writer, value);
            return;
        }
        else if (value instanceof PresenceUpdate) {
            writer.writeUnionHeader(106);
            PresenceUpdate.serializeCore(writer, value);
            return;
        }
        else if (value instanceof FavouriteGifsUpdate) {
            writer.writeUnionHeader(107);
            FavouriteGifsUpdate.serializeCore(writer, value);
            return;
        }
        else if (value instanceof VoiceStateUpdate) {
            writer.writeUnionHeader(108);
            VoiceStateUpdate.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ChannelDeleted) {
            writer.writeUnionHeader(110);
            ChannelDeleted.serializeCore(writer, value);
            return;
        }
        else if (value instanceof MessageFlagsUpdated) {
            writer.writeUnionHeader(111);
            MessageFlagsUpdated.serializeCore(writer, value);
            return;
        }
        else if (value instanceof UserProfileUpdate) {
            writer.writeUnionHeader(112);
            UserProfileUpdate.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ClanMemberRemoved) {
            writer.writeUnionHeader(113);
            ClanMemberRemoved.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ClanMemberUpdated) {
            writer.writeUnionHeader(114);
            ClanMemberUpdated.serializeCore(writer, value);
            return;
        }
        else if (value instanceof TypingStarted) {
            writer.writeUnionHeader(115);
            TypingStarted.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ClanRolesUpdated) {
            writer.writeUnionHeader(116);
            ClanRolesUpdated.serializeCore(writer, value);
            return;
        }
        else if (value instanceof MessagePinUpdated) {
            writer.writeUnionHeader(117);
            MessagePinUpdated.serializeCore(writer, value);
            return;
        }
        else if (value instanceof CallRing) {
            writer.writeUnionHeader(118);
            CallRing.serializeCore(writer, value);
            return;
        }
        else if (value instanceof CallEnded) {
            writer.writeUnionHeader(119);
            CallEnded.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ClanInfoUpdated) {
            writer.writeUnionHeader(120);
            ClanInfoUpdated.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ClanDeleted) {
            writer.writeUnionHeader(121);
            ClanDeleted.serializeCore(writer, value);
            return;
        }
        else if (value instanceof MessageUpdated) {
            writer.writeUnionHeader(122);
            MessageUpdated.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ChannelAcked) {
            writer.writeUnionHeader(123);
            ChannelAcked.serializeCore(writer, value);
            return;
        }
        else if (value instanceof MessageReactionAdded) {
            writer.writeUnionHeader(124);
            MessageReactionAdded.serializeCore(writer, value);
            return;
        }
        else if (value instanceof MessageReactionRemoved) {
            writer.writeUnionHeader(125);
            MessageReactionRemoved.serializeCore(writer, value);
            return;
        }
        else if (value instanceof CollectionItemAdded) {
            writer.writeUnionHeader(126);
            CollectionItemAdded.serializeCore(writer, value);
            return;
        }
        else if (value instanceof CollectionItemRemoved) {
            writer.writeUnionHeader(127);
            CollectionItemRemoved.serializeCore(writer, value);
            return;
        }
        else if (value instanceof CollectionMetadataUpdated) {
            writer.writeUnionHeader(128);
            CollectionMetadataUpdated.serializeCore(writer, value);
            return;
        }
        else if (value instanceof CollectionLiked) {
            writer.writeUnionHeader(129);
            CollectionLiked.serializeCore(writer, value);
            return;
        }
        else if (value instanceof CollectionCommentAdded) {
            writer.writeUnionHeader(130);
            CollectionCommentAdded.serializeCore(writer, value);
            return;
        }
        else if (value instanceof CollectionFollowed) {
            writer.writeUnionHeader(131);
            CollectionFollowed.serializeCore(writer, value);
            return;
        }
        else if (value instanceof CollectionCommentEdited) {
            writer.writeUnionHeader(133);
            CollectionCommentEdited.serializeCore(writer, value);
            return;
        }
        else if (value instanceof CollectionCommentHidden) {
            writer.writeUnionHeader(134);
            CollectionCommentHidden.serializeCore(writer, value);
            return;
        }
        else if (value instanceof CollectionCommentReactionUpdated) {
            writer.writeUnionHeader(135);
            CollectionCommentReactionUpdated.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ForumPostCreated) {
            writer.writeUnionHeader(132);
            ForumPostCreated.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ThreadDeleted) {
            writer.writeUnionHeader(137);
            ThreadDeleted.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ThreadUpdate) {
            writer.writeUnionHeader(138);
            ThreadUpdate.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ThreadListSync) {
            writer.writeUnionHeader(139);
            ThreadListSync.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ThreadMemberUpdate) {
            writer.writeUnionHeader(140);
            ThreadMemberUpdate.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ThreadMembersUpdated) {
            writer.writeUnionHeader(141);
            ThreadMembersUpdated.serializeCore(writer, value);
            return;
        }
        else if (value instanceof InteractionCreate) {
            writer.writeUnionHeader(142);
            InteractionCreate.serializeCore(writer, value);
            return;
        }
        else if (value instanceof InteractionResponse) {
            writer.writeUnionHeader(143);
            InteractionResponse.serializeCore(writer, value);
            return;
        }
        else if (value instanceof ClanCreate) {
            writer.writeUnionHeader(136);
            ClanCreate.serializeCore(writer, value);
            return;
        }
        else if (value instanceof LoungeInit) {
            writer.writeUnionHeader(201);
            LoungeInit.serializeCore(writer, value);
            return;
        }
        else if (value instanceof LoungeSceneUpdate) {
            writer.writeUnionHeader(202);
            LoungeSceneUpdate.serializeCore(writer, value);
            return;
        }
        else if (value instanceof LoungePresenceUpdate) {
            writer.writeUnionHeader(203);
            LoungePresenceUpdate.serializeCore(writer, value);
            return;
        }
        else if (value instanceof WalletUpdate) {
            writer.writeUnionHeader(500);
            WalletUpdate.serializeCore(writer, value);
            return;
        }
        else if (value instanceof TeamCreateSessionStarted) {
            writer.writeUnionHeader(400);
            TeamCreateSessionStarted.serializeCore(writer, value);
            return;
        }
        else if (value instanceof TeamCreateSessionStopped) {
            writer.writeUnionHeader(401);
            TeamCreateSessionStopped.serializeCore(writer, value);
            return;
        }
        else if (value instanceof TeamCreateEditorJoined) {
            writer.writeUnionHeader(402);
            TeamCreateEditorJoined.serializeCore(writer, value);
            return;
        }
        else if (value instanceof TeamCreateEditorLeft) {
            writer.writeUnionHeader(403);
            TeamCreateEditorLeft.serializeCore(writer, value);
            return;
        }
        else if (value instanceof VcIdentifyReq) {
            writer.writeUnionHeader(300);
            VcIdentifyReq.serializeCore(writer, value);
            return;
        }
        else if (value instanceof VcSelectProtocolReq) {
            writer.writeUnionHeader(301);
            VcSelectProtocolReq.serializeCore(writer, value);
            return;
        }
        else if (value instanceof VcConsumerScore) {
            writer.writeUnionHeader(302);
            VcConsumerScore.serializeCore(writer, value);
            return;
        }
        else if (value instanceof VcProducerScore) {
            writer.writeUnionHeader(303);
            VcProducerScore.serializeCore(writer, value);
            return;
        }
        else if (value instanceof VcIdentifyResp) {
            writer.writeUnionHeader(304);
            VcIdentifyResp.serializeCore(writer, value);
            return;
        }
        else if (value instanceof VcSelectProtocolRes) {
            writer.writeUnionHeader(305);
            VcSelectProtocolRes.serializeCore(writer, value);
            return;
        }

        else {
            throw new Error("Concrete type is not in MemoryPackUnion");
        }
    }

    static serializeArray(value: IGatewayEvent[] | null): Uint8Array {
        const writer = MemoryPackWriter.getSharedInstance();
        this.serializeArrayCore(writer, value);
        return writer.toArray();
    }

    static serializeArrayCore(writer: MemoryPackWriter, value: IGatewayEvent[] | null): void {
        writer.writeArray(value, (writer, x) => IGatewayEvent.serializeCore(writer, x));
    }

    static deserialize(buffer: ArrayBuffer): IGatewayEvent | null {
        return this.deserializeCore(new MemoryPackReader(buffer));
    }

    static deserializeCore(reader: MemoryPackReader): IGatewayEvent | null {
        const [ok, tag] = reader.tryReadUnionHeader();
        if (!ok) {
            return null;
        }

        switch (tag) {
            case 0:
                return Identify.deserializeCore(reader);
            case 1:
                return UpdatePresence.deserializeCore(reader);
            case 2:
                return UpdateVoiceState.deserializeCore(reader);
            case 3:
                return UpdateLobbyVoiceStates.deserializeCore(reader);
            case 4:
                return UpdateClanSubscriptions.deserializeCore(reader);
            case 5:
                return ModifyUserClanSettings.deserializeCore(reader);
            case 6:
                return FollowUser.deserializeCore(reader);
            case 7:
                return UnfollowUser.deserializeCore(reader);
            case 8:
                return SendFriendRequest.deserializeCore(reader);
            case 9:
                return BlockUser.deserializeCore(reader);
            case 10:
                return UnblockUser.deserializeCore(reader);
            case 11:
                return UnfriendUser.deserializeCore(reader);
            case 12:
                return ModifyClanListOrder.deserializeCore(reader);
            case 13:
                return SetFavouriteGif.deserializeCore(reader);
            case 14:
                return SendTyping.deserializeCore(reader);
            case 15:
                return ServerMuteMember.deserializeCore(reader);
            case 16:
                return ServerDeafenMember.deserializeCore(reader);
            case 17:
                return VoiceMoveMember.deserializeCore(reader);
            case 18:
                return DeclineCall.deserializeCore(reader);
            case 19:
                return UpdateSelfVoiceState.deserializeCore(reader);
            case 20:
                return SetActiveChannel.deserializeCore(reader);
            case 21:
                return ModifyNotificationSettings.deserializeCore(reader);
            case 22:
                return ModifyPrivacySettings.deserializeCore(reader);
            case 23:
                return ModifyActivityPrivacySettings.deserializeCore(reader);
            case 24:
                return IgnoreUser.deserializeCore(reader);
            case 25:
                return UnignoreUser.deserializeCore(reader);
            case 26:
                return UpdatePlaceSubscriptions.deserializeCore(reader);
            case 27:
                return UpdateCollectionSubscriptions.deserializeCore(reader);
            case 50:
                return LoungeBroadcastScene.deserializeCore(reader);
            case 100:
                return GatewayTest.deserializeCore(reader);
            case 101:
                return MessageCreated.deserializeCore(reader);
            case 109:
                return MessageDeleted.deserializeCore(reader);
            case 102:
                return ChannelUpdate.deserializeCore(reader);
            case 103:
                return VoiceServerUpdate.deserializeCore(reader);
            case 104:
                return UserSettingsUpdate.deserializeCore(reader);
            case 105:
                return RelationshipUpdate.deserializeCore(reader);
            case 106:
                return PresenceUpdate.deserializeCore(reader);
            case 107:
                return FavouriteGifsUpdate.deserializeCore(reader);
            case 108:
                return VoiceStateUpdate.deserializeCore(reader);
            case 110:
                return ChannelDeleted.deserializeCore(reader);
            case 111:
                return MessageFlagsUpdated.deserializeCore(reader);
            case 112:
                return UserProfileUpdate.deserializeCore(reader);
            case 113:
                return ClanMemberRemoved.deserializeCore(reader);
            case 114:
                return ClanMemberUpdated.deserializeCore(reader);
            case 115:
                return TypingStarted.deserializeCore(reader);
            case 116:
                return ClanRolesUpdated.deserializeCore(reader);
            case 117:
                return MessagePinUpdated.deserializeCore(reader);
            case 118:
                return CallRing.deserializeCore(reader);
            case 119:
                return CallEnded.deserializeCore(reader);
            case 120:
                return ClanInfoUpdated.deserializeCore(reader);
            case 121:
                return ClanDeleted.deserializeCore(reader);
            case 122:
                return MessageUpdated.deserializeCore(reader);
            case 123:
                return ChannelAcked.deserializeCore(reader);
            case 124:
                return MessageReactionAdded.deserializeCore(reader);
            case 125:
                return MessageReactionRemoved.deserializeCore(reader);
            case 126:
                return CollectionItemAdded.deserializeCore(reader);
            case 127:
                return CollectionItemRemoved.deserializeCore(reader);
            case 128:
                return CollectionMetadataUpdated.deserializeCore(reader);
            case 129:
                return CollectionLiked.deserializeCore(reader);
            case 130:
                return CollectionCommentAdded.deserializeCore(reader);
            case 131:
                return CollectionFollowed.deserializeCore(reader);
            case 133:
                return CollectionCommentEdited.deserializeCore(reader);
            case 134:
                return CollectionCommentHidden.deserializeCore(reader);
            case 135:
                return CollectionCommentReactionUpdated.deserializeCore(reader);
            case 132:
                return ForumPostCreated.deserializeCore(reader);
            case 137:
                return ThreadDeleted.deserializeCore(reader);
            case 138:
                return ThreadUpdate.deserializeCore(reader);
            case 139:
                return ThreadListSync.deserializeCore(reader);
            case 140:
                return ThreadMemberUpdate.deserializeCore(reader);
            case 141:
                return ThreadMembersUpdated.deserializeCore(reader);
            case 142:
                return InteractionCreate.deserializeCore(reader);
            case 143:
                return InteractionResponse.deserializeCore(reader);
            case 136:
                return ClanCreate.deserializeCore(reader);
            case 201:
                return LoungeInit.deserializeCore(reader);
            case 202:
                return LoungeSceneUpdate.deserializeCore(reader);
            case 203:
                return LoungePresenceUpdate.deserializeCore(reader);
            case 500:
                return WalletUpdate.deserializeCore(reader);
            case 400:
                return TeamCreateSessionStarted.deserializeCore(reader);
            case 401:
                return TeamCreateSessionStopped.deserializeCore(reader);
            case 402:
                return TeamCreateEditorJoined.deserializeCore(reader);
            case 403:
                return TeamCreateEditorLeft.deserializeCore(reader);
            case 300:
                return VcIdentifyReq.deserializeCore(reader);
            case 301:
                return VcSelectProtocolReq.deserializeCore(reader);
            case 302:
                return VcConsumerScore.deserializeCore(reader);
            case 303:
                return VcProducerScore.deserializeCore(reader);
            case 304:
                return VcIdentifyResp.deserializeCore(reader);
            case 305:
                return VcSelectProtocolRes.deserializeCore(reader);

            default:
                throw new Error("Tag is not found in this MemoryPackUnion");
        }
    }

    static deserializeArray(buffer: ArrayBuffer): (IGatewayEvent | null)[] | null {
        return this.deserializeArrayCore(new MemoryPackReader(buffer));
    }

    static deserializeArrayCore(reader: MemoryPackReader): (IGatewayEvent | null)[] | null {
        return reader.readArray(reader => IGatewayEvent.deserializeCore(reader));
    }
}

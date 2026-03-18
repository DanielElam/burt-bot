export const enum MessageFlags {
    None = 0,
    Urgent = 16,
    HasThread = 32,
    Ephemeral = 64,
    SuppressEmbeds = 128,
    Loading = 4096,
    HasSnapshot = 16384,

}
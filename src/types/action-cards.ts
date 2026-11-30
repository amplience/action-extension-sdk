export interface Image {
  type: "Image";
  url: string;
  id?: string;
  tags?: string[];
}
interface ContentBlockMeta {
  /**
   * Optional short label or title.
   */
  label?: string;
}

export interface TextContentBlock extends ContentBlockMeta {
  type: "text";
  content: string;
  markdown?: boolean;
}

export interface ImageContentBlock extends ContentBlockMeta {
  type: "image";
  content: Image;
}

export interface ImagesContentBlock extends ContentBlockMeta {
  type: "images";
  content: Image[];
}

export interface CodeContentBlock extends ContentBlockMeta {
  type: "code";
  content: string;
  language?: string;
}

export interface FileContentBlock extends ContentBlockMeta {
  type: "file";
  content: string;
  contentType: string;
  name: string;
  ext: string;
}

export type ContentBlock =
  | TextContentBlock
  | ImageContentBlock
  | ImagesContentBlock
  | CodeContentBlock
  | FileContentBlock;

export type IconColor = "light" | "dark" | string;

export type IconName =
  | "plus"
  | "video-plus"
  | "photo-plus"
  | "square-plus"
  | "slideshow"
  | "share"
  | "numbers"
  | "template"
  | "layout"
  | "float-right"
  | "float-left"
  | "separator"
  | "layout-bottombar"
  | "layout-grid"
  | "table-plus"
  | "columns-2"
  | "columns-3"
  | "column-map-plus"
  | "clock-hour-11"
  | "list"
  | "list-numbers"
  | "link"
  | "code"
  | "seo"
  | "html"
  | "section"
  | "container"
  | "blockquote"
  | "text-plus"
  | "article"
  | "typography"
  | "heading"
  | "carousel-horizontal"
  | "carousel-vertical"
  | "device-laptop"
  | "device-mobile"
  | "device-tablet"
  | "color-swatch"
  | "music"
  | "sparkles"
  | "language"
  | "bolt"
  | "edit"
  | "photo"
  | "message"
  | "search"
  | "upload"
  | "settings"
  | "align-justified"
  | "clock"
  | "x"
  | "clock-cancel"
  | "check"
  | "checks"
  | "download"
  | "exclamation-circle"
  | "git-branch-deleted"
  | "info-circle"
  | "alert-triangle"
  | "file-plus"
  | "trash"
  | "pencil-check"
  | "pencil-cancel"
  | "pencil-search"
  | "cloud"
  | "cloud-search"
  | "cloud-cog"
  | "cloud-x"
  | "cloud-bolt"
  | "cloud-check"
  | "cloud-down"
  | "cloud-up"
  | "cloud-upload"
  | "cloud-code"
  | "cloud-plus"
  | "shirt"
  | "shirt-off"
  | "shopping-bag"
  | "shopping-cart"
  | "tags"
  | "file-type-txt"
  | "file-type-csv"
  | "file-type-xml"
  | "file-type-html"
  | "file-text"
  | "file-text-ai";

export type AlertStatus =
  | "info"
  | "success"
  | "warning"
  | "error"
  | "in-progress"
  | "cancelled"
  | "completed"
  | "expired"
  | "created"
  | "updated"
  | "deleted"
  | "publish";

export interface ActionCardMeta {
  /**
   * Optional short label or title for the card.
   */
  label?: string;
}
export interface ActionCardAppearance {
  /**
   * Optional primary color used to contrast the icon
   */
  primaryColor?: string;

  /**
   * Optional icon to visually represent the card.
   */
  icon?: IconName;

  /**
   * Optional icon color
   */
  iconColor?: IconColor;
}

export interface ActionCardAlert {
  /**
   * Optional status to indicate if the work was compelted correctly.
   */
  alertStatus?: AlertStatus;

  /**
   * Optional short label to describe the status.
   */
  alertStatusLabel?: string;
}

export interface ActionTextCard
  extends
    ActionCardMeta,
    ActionCardAppearance,
    ActionCardAlert,
    TextContentBlock {}

export interface ActionImageCard
  extends
    ActionCardMeta,
    ActionCardAppearance,
    ActionCardAlert,
    ImageContentBlock {}

export interface ActionImagesCard
  extends
    ActionCardMeta,
    ActionCardAppearance,
    ActionCardAlert,
    ImagesContentBlock {}

export interface ActionCodeCard
  extends
    ActionCardMeta,
    ActionCardAppearance,
    ActionCardAlert,
    CodeContentBlock {}

export interface ActionErrorCard
  extends ActionCardMeta, ActionCardAppearance, ActionCardAlert {
  type: "error";
  message: string;
}

export interface ActionAlertCard extends ActionCardAppearance, ActionCardAlert {
  type: "alert";
  message: string;
}

export interface ActionFileCard
  extends
    ActionCardMeta,
    ActionCardAppearance,
    ActionCardAlert,
    FileContentBlock {}

export interface ActionBlockCard
  extends ActionCardMeta, ActionCardAppearance, ActionCardAlert {
  type: "block";
  blocks: ContentBlock[];
}

export enum ActionCardDisplay {
  hidden,
  input, // Hidden normally, but shown on a chat UI.
  progress,
  output,
}

export type ActionCard =
  | ActionTextCard
  | ActionAlertCard
  | ActionImageCard
  | ActionImagesCard
  | ActionCodeCard
  | ActionErrorCard
  | ActionFileCard
  | ActionBlockCard;

export type ActionCards = {
  /**
   * Display type for the action summary.
   */
  display: ActionCardDisplay;

  /**
   * Label to display for the action summary. If not provided, the action label is used.
   */
  label?: string;

  /**
   * Cards to display in the action summary. If no cards are present, the action summary cannot be expanded.
   * If not provided, assumed empty array.
   */
  cards?: ActionCard[];
};

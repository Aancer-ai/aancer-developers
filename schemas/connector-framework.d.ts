import * as z from 'zod/mini';
import { LanguageModel, Tool } from 'ai';

declare enum PackageType {
    ARCHIVE = "ARCHIVE",
    REGISTRY = "REGISTRY"
}
declare enum PieceType {
    CUSTOM = "CUSTOM",
    OFFICIAL = "OFFICIAL"
}
declare enum PieceCategory {
    ARTIFICIAL_INTELLIGENCE = "ARTIFICIAL_INTELLIGENCE",
    COMMUNICATION = "COMMUNICATION",
    COMMERCE = "COMMERCE",
    CORE = "CORE",
    UNIVERSAL_AI = "UNIVERSAL_AI",
    FLOW_CONTROL = "FLOW_CONTROL",
    BUSINESS_INTELLIGENCE = "BUSINESS_INTELLIGENCE",
    ACCOUNTING = "ACCOUNTING",
    PRODUCTIVITY = "PRODUCTIVITY",
    CONTENT_AND_FILES = "CONTENT_AND_FILES",
    DEVELOPER_TOOLS = "DEVELOPER_TOOLS",
    CUSTOMER_SUPPORT = "CUSTOMER_SUPPORT",
    FORMS_AND_SURVEYS = "FORMS_AND_SURVEYS",
    HUMAN_RESOURCES = "HUMAN_RESOURCES",
    PAYMENT_PROCESSING = "PAYMENT_PROCESSING",
    MARKETING = "MARKETING",
    SALES_AND_CRM = "SALES_AND_CRM"
}

declare enum AppConnectionType {
    OAUTH2 = "OAUTH2",
    PLATFORM_OAUTH2 = "PLATFORM_OAUTH2",
    CLOUD_OAUTH2 = "CLOUD_OAUTH2",
    SECRET_TEXT = "SECRET_TEXT",
    BASIC_AUTH = "BASIC_AUTH",
    CUSTOM_AUTH = "CUSTOM_AUTH",
    OIDC = "OIDC",
    NO_AUTH = "NO_AUTH"
}
declare enum OAuth2GrantType {
    AUTHORIZATION_CODE = "authorization_code",
    CLIENT_CREDENTIALS = "client_credentials"
}
declare const BOTH_CLIENT_CREDENTIALS_AND_AUTHORIZATION_CODE = "both_client_credentials_and_authorization_code";
type SecretTextConnectionValue = {
    type: AppConnectionType.SECRET_TEXT;
    secret_text: string;
};
type BasicAuthConnectionValue = {
    username: string;
    password: string;
    type: AppConnectionType.BASIC_AUTH;
};
type BaseOAuth2ConnectionValue = {
    expires_in?: number;
    client_id: string;
    token_type: string;
    access_token: string;
    claimed_at: number;
    refresh_token: string;
    scope: string;
    token_url: string;
    grant_type?: OAuth2GrantType;
    data: Record<string, any>;
    props?: Record<string, unknown>;
};
type CustomAuthConnectionValue<T extends Record<string, unknown> = Record<string, unknown>> = {
    type: AppConnectionType.CUSTOM_AUTH;
    props: T;
    access_token?: string;
    token_refresh_at?: number;
};
type OIDCConnectionValue<T extends Record<string, unknown> = Record<string, unknown>> = {
    type: AppConnectionType.OIDC;
    props: T;
};
type CloudOAuth2ConnectionValue = {
    type: AppConnectionType.CLOUD_OAUTH2;
} & BaseOAuth2ConnectionValue;
type PlatformOAuth2ConnectionValue = {
    type: AppConnectionType.PLATFORM_OAUTH2;
    redirect_url: string;
} & BaseOAuth2ConnectionValue;
type OAuth2ConnectionValueWithApp = {
    type: AppConnectionType.OAUTH2;
    client_secret: string;
    redirect_url: string;
} & BaseOAuth2ConnectionValue;
type NoAuthConnectionValue = {
    type: AppConnectionType.NO_AUTH;
};
type AppConnectionValue<T extends AppConnectionType = AppConnectionType, PropsType extends Record<string, unknown> = Record<string, unknown>> = T extends AppConnectionType.SECRET_TEXT ? SecretTextConnectionValue : T extends AppConnectionType.BASIC_AUTH ? BasicAuthConnectionValue : T extends AppConnectionType.CLOUD_OAUTH2 ? CloudOAuth2ConnectionValue : T extends AppConnectionType.PLATFORM_OAUTH2 ? PlatformOAuth2ConnectionValue : T extends AppConnectionType.OAUTH2 ? OAuth2ConnectionValueWithApp : T extends AppConnectionType.CUSTOM_AUTH ? CustomAuthConnectionValue<PropsType> : T extends AppConnectionType.OIDC ? OIDCConnectionValue<PropsType> : T extends AppConnectionType.NO_AUTH ? NoAuthConnectionValue : never;

declare enum TriggerStrategy {
    POLLING = "POLLING",
    WEBHOOK = "WEBHOOK",
    APP_WEBHOOK = "APP_WEBHOOK",
    MANUAL = "MANUAL"
}
declare enum WebhookHandshakeStrategy {
    NONE = "NONE",
    HEADER_PRESENT = "HEADER_PRESENT",
    QUERY_PRESENT = "QUERY_PRESENT",
    BODY_PARAM_PRESENT = "BODY_PARAM_PRESENT",
    HEAD_REQUEST = "HEAD_REQUEST"
}
declare const WebhookHandshakeConfiguration: z.ZodMiniObject<{
    strategy: z.ZodMiniEnum<typeof WebhookHandshakeStrategy>;
    paramName: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type WebhookHandshakeConfiguration = z.infer<typeof WebhookHandshakeConfiguration>;
declare enum TriggerTestStrategy {
    SIMULATION = "SIMULATION",
    TEST_FUNCTION = "TEST_FUNCTION"
}

declare enum ExecutionType {
    BEGIN = "BEGIN",
    RESUME = "RESUME"
}
declare enum PauseType {
    DELAY = "DELAY",
    WEBHOOK = "WEBHOOK"
}
declare enum StreamStepProgress {
    WEBSOCKET = "WEBSOCKET",
    NONE = "NONE"
}
declare const RespondResponse: z.ZodMiniObject<{
    status: z.ZodMiniOptional<z.ZodMiniNumber<number>>;
    body: z.ZodMiniOptional<z.ZodMiniUnknown>;
    headers: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
}, z.z.core.$strip>;
type RespondResponse = z.infer<typeof RespondResponse>;
declare const DelayPauseMetadata: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PauseType.DELAY>;
    resumeDateTime: z.ZodMiniString<string>;
    requestIdToReply: z.ZodMiniOptional<z.ZodMiniString<string>>;
    handlerId: z.ZodMiniOptional<z.ZodMiniString<string>>;
    streamStepProgress: z.ZodMiniOptional<z.ZodMiniEnum<typeof StreamStepProgress>>;
}, z.z.core.$strip>;
type DelayPauseMetadata = z.infer<typeof DelayPauseMetadata>;
declare const WebhookPauseMetadata: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PauseType.WEBHOOK>;
    requestId: z.ZodMiniString<string>;
    requestIdToReply: z.ZodMiniOptional<z.ZodMiniString<string>>;
    response: z.ZodMiniObject<{
        status: z.ZodMiniOptional<z.ZodMiniNumber<number>>;
        body: z.ZodMiniOptional<z.ZodMiniUnknown>;
        headers: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
    }, z.z.core.$strip>;
    handlerId: z.ZodMiniOptional<z.ZodMiniString<string>>;
    streamStepProgress: z.ZodMiniOptional<z.ZodMiniEnum<typeof StreamStepProgress>>;
}, z.z.core.$strip>;
type WebhookPauseMetadata = z.infer<typeof WebhookPauseMetadata>;
declare const PauseMetadata: z.ZodMiniUnion<readonly [z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PauseType.DELAY>;
    resumeDateTime: z.ZodMiniString<string>;
    requestIdToReply: z.ZodMiniOptional<z.ZodMiniString<string>>;
    handlerId: z.ZodMiniOptional<z.ZodMiniString<string>>;
    streamStepProgress: z.ZodMiniOptional<z.ZodMiniEnum<typeof StreamStepProgress>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PauseType.WEBHOOK>;
    requestId: z.ZodMiniString<string>;
    requestIdToReply: z.ZodMiniOptional<z.ZodMiniString<string>>;
    response: z.ZodMiniObject<{
        status: z.ZodMiniOptional<z.ZodMiniNumber<number>>;
        body: z.ZodMiniOptional<z.ZodMiniUnknown>;
        headers: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
    }, z.z.core.$strip>;
    handlerId: z.ZodMiniOptional<z.ZodMiniString<string>>;
    streamStepProgress: z.ZodMiniOptional<z.ZodMiniEnum<typeof StreamStepProgress>>;
}, z.z.core.$strip>]>;
type PauseMetadata = z.infer<typeof PauseMetadata>;

declare enum MarkdownVariant {
    BORDERLESS = "BORDERLESS",
    INFO = "INFO",
    WARNING = "WARNING",
    TIP = "TIP"
}

declare const TriggerPayload: z.ZodMiniObject<{
    body: z.ZodMiniUnknown;
    rawBody: z.ZodMiniOptional<z.ZodMiniUnknown>;
    headers: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>;
    queryParams: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type TriggerPayload<T = unknown> = {
    body: T;
    rawBody?: unknown;
    method?: string;
    headers: Record<string, string>;
    queryParams: Record<string, string>;
};
type EventPayload<B = unknown> = {
    body: B;
    rawBody?: unknown;
    method: string;
    headers: Record<string, string>;
    queryParams: Record<string, string>;
};
type ParseEventResponse = {
    event?: string;
    identifierValue?: string;
    reply?: {
        headers: Record<string, string>;
        body: unknown;
    };
};
type ResumePayload = TriggerPayload;

declare function isString(str: unknown): str is string;
declare function isNil<T>(value: T | null | undefined): value is null | undefined;
declare function kebabCase(str: string): string;
declare function isEmpty<T>(value: T | null | undefined): boolean;
declare function startCase(str: string): string;
declare function camelCase(str: string): string;
declare function pickBy<T extends Record<string, unknown>>(object: T, predicate: (value: T[keyof T], key: keyof T) => boolean): Partial<T>;
declare function chunk<T>(records: T[], size: number): T[][];
declare function unique<T>(array: T[]): T[];

declare const spreadIfDefined: <T>(key: string, value: T | undefined | null) => Record<string, T>;

declare function assertNotNullOrUndefined<T>(value: T | null | undefined, fieldName: string): asserts value is T;
declare const isNotUndefined: <T>(value: T | undefined) => value is T;

type Success<T> = {
    data: T;
    error: null;
};
type Failure<E> = {
    data: null;
    error: E;
};
type Result<T, E = Error> = Success<T> | Failure<E>;
declare function tryCatch<T, E = Error>(fn: () => Promise<T>): Promise<Result<T, E>>;

declare const ApId: z.ZodMiniString<string>;
type ApId = z.infer<typeof ApId>;
declare const apId: (size?: number) => string;
type ProjectId = ApId;
type FlowRunId = ApId;

type Cursor = string | null;
type SeekPage<T> = {
    next: Cursor;
    previous: Cursor;
    data: T[];
};
declare const SeekPage: (t: z.ZodMiniType) => z.ZodMiniType;

declare enum LocalesEnum {
    DUTCH = "nl",
    ENGLISH = "en",
    GERMAN = "de",
    FRENCH = "fr",
    SPANISH = "es",
    JAPANESE = "ja",
    CHINESE_SIMPLIFIED = "zh",
    PORTUGUESE = "pt",
    ARABIC = "ar",
    CHINESE_TRADITIONAL = "zh-TW"
}

declare enum AIProviderName {
    OPENAI = "openai",
    OPENROUTER = "openrouter",
    ANTHROPIC = "anthropic",
    AZURE = "azure",
    GOOGLE = "google",
    \u0041CTIVEPIECES = "\u0061ctivepieces",
    CLOUDFLARE_GATEWAY = "cloudflare-gateway",
    CUSTOM = "custom",
    BEDROCK = "bedrock",
    MISTRAL = "mistral"
}

declare const TASK_COMPLETION_TOOL_NAME = "updateTaskStatus";
declare enum AgentToolType {
    PIECE = "PIECE",
    FLOW = "FLOW",
    MCP = "MCP",
    KNOWLEDGE_BASE = "KNOWLEDGE_BASE"
}
declare enum FieldControlMode {
    AGENT_DECIDE = "agent-decide",
    CHOOSE_YOURSELF = "choose-yourself",
    LEAVE_EMPTY = "leave-empty"
}
declare enum KnowledgeBaseSourceType {
    FILE = "FILE",
    TABLE = "TABLE"
}
declare enum McpProtocol {
    SSE = "sse",
    STREAMABLE_HTTP = "streamable-http",
    SIMPLE_HTTP = "http"
}
declare enum McpAuthType {
    NONE = "none",
    ACCESS_TOKEN = "access_token",
    API_KEY = "api_key",
    HEADERS = "headers"
}
declare enum AgentOutputFieldType {
    TEXT = "text",
    NUMBER = "number",
    BOOLEAN = "boolean"
}
declare enum AgentTaskStatus {
    COMPLETED = "COMPLETED",
    FAILED = "FAILED",
    IN_PROGRESS = "IN_PROGRESS"
}
declare enum ContentBlockType {
    MARKDOWN = "MARKDOWN",
    TOOL_CALL = "TOOL_CALL"
}
declare enum ToolCallStatus {
    IN_PROGRESS = "in-progress",
    COMPLETED = "completed"
}
declare enum ExecutionToolStatus {
    SUCCESS = "SUCCESS",
    FAILED = "FAILED"
}
declare enum ToolCallType {
    PIECE = "PIECE",
    FLOW = "FLOW",
    MCP = "MCP",
    KNOWLEDGE_BASE = "KNOWLEDGE_BASE",
    UNKNOWN = "UNKNOWN"
}
declare enum AgentPieceProps {
    AGENT_TOOLS = "agentTools",
    STRUCTURED_OUTPUT = "structuredOutput",
    PROMPT = "prompt",
    MAX_STEPS = "maxSteps",
    AI_PROVIDER_MODEL = "aiProviderModel",
    WEB_SEARCH = "webSearch",
    WEB_SEARCH_OPTIONS = "webSearchOptions"
}
declare const AgentPieceTool: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<AgentToolType.PIECE>;
    toolName: z.ZodMiniString<string>;
    pieceMetadata: z.ZodMiniObject<{
        pieceName: z.ZodMiniString<string>;
        pieceVersion: z.ZodMiniString<string>;
        actionName: z.ZodMiniString<string>;
        predefinedInput: z.ZodMiniOptional<z.ZodMiniObject<{
            auth: z.ZodMiniOptional<z.ZodMiniString<string>>;
            fields: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniObject<{
                mode: z.ZodMiniEnum<typeof FieldControlMode>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>;
}, z.z.core.$strip>;
type AgentPieceTool = z.infer<typeof AgentPieceTool>;
declare const McpAuthConfig: z.ZodMiniDiscriminatedUnion<[z.ZodMiniObject<{
    type: z.ZodMiniLiteral<McpAuthType.NONE>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<McpAuthType.ACCESS_TOKEN>;
    accessToken: z.ZodMiniString<string>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<McpAuthType.API_KEY>;
    apiKey: z.ZodMiniString<string>;
    apiKeyHeader: z.ZodMiniString<string>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<McpAuthType.HEADERS>;
    headers: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>;
}, z.z.core.$strip>], "type">;
type McpAuthConfig = z.infer<typeof McpAuthConfig>;
declare const AgentFlowTool: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<AgentToolType.FLOW>;
    toolName: z.ZodMiniString<string>;
    externalFlowId: z.ZodMiniString<string>;
    flowDisplayName: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type AgentFlowTool = z.infer<typeof AgentFlowTool>;
declare const AgentMcpTool: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<AgentToolType.MCP>;
    toolName: z.ZodMiniString<string>;
    serverUrl: z.ZodMiniURL;
    protocol: z.ZodMiniEnum<typeof McpProtocol>;
    auth: z.ZodMiniDiscriminatedUnion<[z.ZodMiniObject<{
        type: z.ZodMiniLiteral<McpAuthType.NONE>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<McpAuthType.ACCESS_TOKEN>;
        accessToken: z.ZodMiniString<string>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<McpAuthType.API_KEY>;
        apiKey: z.ZodMiniString<string>;
        apiKeyHeader: z.ZodMiniString<string>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<McpAuthType.HEADERS>;
        headers: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>;
    }, z.z.core.$strip>], "type">;
}, z.z.core.$strip>;
type AgentMcpTool = z.infer<typeof AgentMcpTool>;
declare const AgentKnowledgeBaseTool: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<AgentToolType.KNOWLEDGE_BASE>;
    toolName: z.ZodMiniString<string>;
    sourceType: z.ZodMiniEnum<typeof KnowledgeBaseSourceType>;
    sourceId: z.ZodMiniString<string>;
    sourceName: z.ZodMiniString<string>;
}, z.z.core.$strip>;
type AgentKnowledgeBaseTool = z.infer<typeof AgentKnowledgeBaseTool>;
declare const AgentTool: z.ZodMiniDiscriminatedUnion<[z.ZodMiniObject<{
    type: z.ZodMiniLiteral<AgentToolType.PIECE>;
    toolName: z.ZodMiniString<string>;
    pieceMetadata: z.ZodMiniObject<{
        pieceName: z.ZodMiniString<string>;
        pieceVersion: z.ZodMiniString<string>;
        actionName: z.ZodMiniString<string>;
        predefinedInput: z.ZodMiniOptional<z.ZodMiniObject<{
            auth: z.ZodMiniOptional<z.ZodMiniString<string>>;
            fields: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniObject<{
                mode: z.ZodMiniEnum<typeof FieldControlMode>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<AgentToolType.FLOW>;
    toolName: z.ZodMiniString<string>;
    externalFlowId: z.ZodMiniString<string>;
    flowDisplayName: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<AgentToolType.MCP>;
    toolName: z.ZodMiniString<string>;
    serverUrl: z.ZodMiniURL;
    protocol: z.ZodMiniEnum<typeof McpProtocol>;
    auth: z.ZodMiniDiscriminatedUnion<[z.ZodMiniObject<{
        type: z.ZodMiniLiteral<McpAuthType.NONE>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<McpAuthType.ACCESS_TOKEN>;
        accessToken: z.ZodMiniString<string>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<McpAuthType.API_KEY>;
        apiKey: z.ZodMiniString<string>;
        apiKeyHeader: z.ZodMiniString<string>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<McpAuthType.HEADERS>;
        headers: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>;
    }, z.z.core.$strip>], "type">;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<AgentToolType.KNOWLEDGE_BASE>;
    toolName: z.ZodMiniString<string>;
    sourceType: z.ZodMiniEnum<typeof KnowledgeBaseSourceType>;
    sourceId: z.ZodMiniString<string>;
    sourceName: z.ZodMiniString<string>;
}, z.z.core.$strip>], "type">;
type AgentTool = z.infer<typeof AgentTool>;
declare const AgentOutputField: z.ZodMiniObject<{
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    type: z.ZodMiniEnum<typeof AgentOutputFieldType>;
}, z.z.core.$strip>;
type AgentOutputField = z.infer<typeof AgentOutputField>;
declare const MarkdownContentBlock: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<ContentBlockType.MARKDOWN>;
    markdown: z.ZodMiniString<string>;
}, z.z.core.$strip>;
type MarkdownContentBlock = z.infer<typeof MarkdownContentBlock>;
declare const toolCallBaseSchema: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<ContentBlockType.TOOL_CALL>;
    input: z.ZodMiniOptional<z.ZodMiniNullable<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnknown>>>;
    output: z.ZodMiniOptional<z.ZodMiniUnknown>;
    toolName: z.ZodMiniString<string>;
    status: z.ZodMiniEnum<typeof ToolCallStatus>;
    toolCallId: z.ZodMiniString<string>;
    startTime: z.ZodMiniString<string>;
    endTime: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
declare const ToolCallContentBlock: z.ZodMiniDiscriminatedUnion<[z.ZodMiniObject<{
    toolCallType: z.ZodMiniLiteral<ToolCallType.PIECE>;
    pieceName: z.ZodMiniString<string>;
    pieceVersion: z.ZodMiniString<string>;
    actionName: z.ZodMiniString<string>;
    type: z.ZodMiniLiteral<ContentBlockType.TOOL_CALL>;
    input: z.ZodMiniOptional<z.ZodMiniNullable<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnknown>>>;
    output: z.ZodMiniOptional<z.ZodMiniUnknown>;
    toolName: z.ZodMiniString<string>;
    status: z.ZodMiniEnum<typeof ToolCallStatus>;
    toolCallId: z.ZodMiniString<string>;
    startTime: z.ZodMiniString<string>;
    endTime: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    toolCallType: z.ZodMiniLiteral<ToolCallType.FLOW>;
    displayName: z.ZodMiniString<string>;
    externalFlowId: z.ZodMiniString<string>;
    type: z.ZodMiniLiteral<ContentBlockType.TOOL_CALL>;
    input: z.ZodMiniOptional<z.ZodMiniNullable<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnknown>>>;
    output: z.ZodMiniOptional<z.ZodMiniUnknown>;
    toolName: z.ZodMiniString<string>;
    status: z.ZodMiniEnum<typeof ToolCallStatus>;
    toolCallId: z.ZodMiniString<string>;
    startTime: z.ZodMiniString<string>;
    endTime: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    toolCallType: z.ZodMiniLiteral<ToolCallType.MCP>;
    displayName: z.ZodMiniString<string>;
    serverUrl: z.ZodMiniString<string>;
    type: z.ZodMiniLiteral<ContentBlockType.TOOL_CALL>;
    input: z.ZodMiniOptional<z.ZodMiniNullable<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnknown>>>;
    output: z.ZodMiniOptional<z.ZodMiniUnknown>;
    toolName: z.ZodMiniString<string>;
    status: z.ZodMiniEnum<typeof ToolCallStatus>;
    toolCallId: z.ZodMiniString<string>;
    startTime: z.ZodMiniString<string>;
    endTime: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    toolCallType: z.ZodMiniLiteral<ToolCallType.KNOWLEDGE_BASE>;
    displayName: z.ZodMiniString<string>;
    sourceType: z.ZodMiniString<string>;
    type: z.ZodMiniLiteral<ContentBlockType.TOOL_CALL>;
    input: z.ZodMiniOptional<z.ZodMiniNullable<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnknown>>>;
    output: z.ZodMiniOptional<z.ZodMiniUnknown>;
    toolName: z.ZodMiniString<string>;
    status: z.ZodMiniEnum<typeof ToolCallStatus>;
    toolCallId: z.ZodMiniString<string>;
    startTime: z.ZodMiniString<string>;
    endTime: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    toolCallType: z.ZodMiniLiteral<ToolCallType.UNKNOWN>;
    displayName: z.ZodMiniString<string>;
    type: z.ZodMiniLiteral<ContentBlockType.TOOL_CALL>;
    input: z.ZodMiniOptional<z.ZodMiniNullable<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnknown>>>;
    output: z.ZodMiniOptional<z.ZodMiniUnknown>;
    toolName: z.ZodMiniString<string>;
    status: z.ZodMiniEnum<typeof ToolCallStatus>;
    toolCallId: z.ZodMiniString<string>;
    startTime: z.ZodMiniString<string>;
    endTime: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>], "toolCallType">;
type ToolCallContentBlock = z.infer<typeof ToolCallContentBlock>;
declare const AgentStepBlock: z.ZodMiniUnion<readonly [z.ZodMiniObject<{
    type: z.ZodMiniLiteral<ContentBlockType.MARKDOWN>;
    markdown: z.ZodMiniString<string>;
}, z.z.core.$strip>, z.ZodMiniDiscriminatedUnion<[z.ZodMiniObject<{
    toolCallType: z.ZodMiniLiteral<ToolCallType.PIECE>;
    pieceName: z.ZodMiniString<string>;
    pieceVersion: z.ZodMiniString<string>;
    actionName: z.ZodMiniString<string>;
    type: z.ZodMiniLiteral<ContentBlockType.TOOL_CALL>;
    input: z.ZodMiniOptional<z.ZodMiniNullable<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnknown>>>;
    output: z.ZodMiniOptional<z.ZodMiniUnknown>;
    toolName: z.ZodMiniString<string>;
    status: z.ZodMiniEnum<typeof ToolCallStatus>;
    toolCallId: z.ZodMiniString<string>;
    startTime: z.ZodMiniString<string>;
    endTime: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    toolCallType: z.ZodMiniLiteral<ToolCallType.FLOW>;
    displayName: z.ZodMiniString<string>;
    externalFlowId: z.ZodMiniString<string>;
    type: z.ZodMiniLiteral<ContentBlockType.TOOL_CALL>;
    input: z.ZodMiniOptional<z.ZodMiniNullable<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnknown>>>;
    output: z.ZodMiniOptional<z.ZodMiniUnknown>;
    toolName: z.ZodMiniString<string>;
    status: z.ZodMiniEnum<typeof ToolCallStatus>;
    toolCallId: z.ZodMiniString<string>;
    startTime: z.ZodMiniString<string>;
    endTime: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    toolCallType: z.ZodMiniLiteral<ToolCallType.MCP>;
    displayName: z.ZodMiniString<string>;
    serverUrl: z.ZodMiniString<string>;
    type: z.ZodMiniLiteral<ContentBlockType.TOOL_CALL>;
    input: z.ZodMiniOptional<z.ZodMiniNullable<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnknown>>>;
    output: z.ZodMiniOptional<z.ZodMiniUnknown>;
    toolName: z.ZodMiniString<string>;
    status: z.ZodMiniEnum<typeof ToolCallStatus>;
    toolCallId: z.ZodMiniString<string>;
    startTime: z.ZodMiniString<string>;
    endTime: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    toolCallType: z.ZodMiniLiteral<ToolCallType.KNOWLEDGE_BASE>;
    displayName: z.ZodMiniString<string>;
    sourceType: z.ZodMiniString<string>;
    type: z.ZodMiniLiteral<ContentBlockType.TOOL_CALL>;
    input: z.ZodMiniOptional<z.ZodMiniNullable<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnknown>>>;
    output: z.ZodMiniOptional<z.ZodMiniUnknown>;
    toolName: z.ZodMiniString<string>;
    status: z.ZodMiniEnum<typeof ToolCallStatus>;
    toolCallId: z.ZodMiniString<string>;
    startTime: z.ZodMiniString<string>;
    endTime: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    toolCallType: z.ZodMiniLiteral<ToolCallType.UNKNOWN>;
    displayName: z.ZodMiniString<string>;
    type: z.ZodMiniLiteral<ContentBlockType.TOOL_CALL>;
    input: z.ZodMiniOptional<z.ZodMiniNullable<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnknown>>>;
    output: z.ZodMiniOptional<z.ZodMiniUnknown>;
    toolName: z.ZodMiniString<string>;
    status: z.ZodMiniEnum<typeof ToolCallStatus>;
    toolCallId: z.ZodMiniString<string>;
    startTime: z.ZodMiniString<string>;
    endTime: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>], "toolCallType">]>;
type AgentStepBlock = z.infer<typeof AgentStepBlock>;
declare function buildAuthHeaders(authConfig: McpAuthConfig): Record<string, string>;
declare function createToolName(name: string): string;
declare function createPieceToolName(pieceName: string, actionName: string): string;
declare const mcpToolNameUtils: {
    createToolName: typeof createToolName;
    createPieceToolName: typeof createPieceToolName;
};
type ToolCallBase = z.infer<typeof toolCallBaseSchema>;
type AgentProviderModel = {
    provider: AIProviderName;
    model: string;
};
type AgentResult = {
    prompt: string;
    steps: AgentStepBlock[];
    status: AgentTaskStatus;
    structuredOutput?: unknown;
};

declare enum AIProviderModelType {
    IMAGE = "image",
    TEXT = "text"
}
declare const BaseAIProviderAuthConfig: z.ZodMiniObject<{
    apiKey: z.ZodMiniString<string>;
}, z.z.core.$strip>;
type BaseAIProviderAuthConfig = z.infer<typeof BaseAIProviderAuthConfig>;
declare const BedrockProviderAuthConfig: z.ZodMiniObject<{
    accessKeyId: z.ZodMiniString<string>;
    secretAccessKey: z.ZodMiniString<string>;
}, z.z.core.$strip>;
type BedrockProviderAuthConfig = z.infer<typeof BedrockProviderAuthConfig>;
declare const OpenAICompatibleProviderConfig: z.ZodMiniObject<{
    apiKeyHeader: z.ZodMiniString<string>;
    baseUrl: z.ZodMiniString<string>;
    models: z.ZodMiniArray<z.ZodMiniObject<{
        modelId: z.ZodMiniString<string>;
        modelName: z.ZodMiniString<string>;
        modelType: z.ZodMiniEnum<typeof AIProviderModelType>;
    }, z.z.core.$strip>>;
    defaultHeaders: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
}, z.z.core.$strip>;
type OpenAICompatibleProviderConfig = z.infer<typeof OpenAICompatibleProviderConfig>;
declare const CloudflareGatewayProviderConfig: z.ZodMiniObject<{
    accountId: z.ZodMiniString<string>;
    gatewayId: z.ZodMiniString<string>;
    models: z.ZodMiniArray<z.ZodMiniObject<{
        modelId: z.ZodMiniString<string>;
        modelName: z.ZodMiniString<string>;
        modelType: z.ZodMiniEnum<typeof AIProviderModelType>;
    }, z.z.core.$strip>>;
    vertexProject: z.ZodMiniOptional<z.ZodMiniString<string>>;
    vertexRegion: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type CloudflareGatewayProviderConfig = z.infer<typeof CloudflareGatewayProviderConfig>;
declare const AzureProviderConfig: z.ZodMiniObject<{
    resourceName: z.ZodMiniString<string>;
    apiVersion: z.ZodMiniPipe<z.ZodMiniTransform<unknown, unknown>, z.ZodMiniOptional<z.ZodMiniString<string>>>;
}, z.z.core.$strip>;
type AzureProviderConfig = z.infer<typeof AzureProviderConfig>;
declare const BedrockProviderConfig: z.ZodMiniObject<{
    region: z.ZodMiniString<string>;
}, z.z.core.$strip>;
type BedrockProviderConfig = z.infer<typeof BedrockProviderConfig>;
declare const AIProviderModel: z.ZodMiniObject<{
    id: z.ZodMiniString<string>;
    name: z.ZodMiniString<string>;
    type: z.ZodMiniEnum<typeof AIProviderModelType>;
}, z.z.core.$strip>;
type AIProviderModel = z.infer<typeof AIProviderModel>;
declare const AIProviderWithoutSensitiveData: z.ZodMiniObject<{
    id: z.ZodMiniString<string>;
    name: z.ZodMiniString<string>;
    provider: z.ZodMiniEnum<typeof AIProviderName>;
    config: z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        apiKeyHeader: z.ZodMiniString<string>;
        baseUrl: z.ZodMiniString<string>;
        models: z.ZodMiniArray<z.ZodMiniObject<{
            modelId: z.ZodMiniString<string>;
            modelName: z.ZodMiniString<string>;
            modelType: z.ZodMiniEnum<typeof AIProviderModelType>;
        }, z.z.core.$strip>>;
        defaultHeaders: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        accountId: z.ZodMiniString<string>;
        gatewayId: z.ZodMiniString<string>;
        models: z.ZodMiniArray<z.ZodMiniObject<{
            modelId: z.ZodMiniString<string>;
            modelName: z.ZodMiniString<string>;
            modelType: z.ZodMiniEnum<typeof AIProviderModelType>;
        }, z.z.core.$strip>>;
        vertexProject: z.ZodMiniOptional<z.ZodMiniString<string>>;
        vertexRegion: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        resourceName: z.ZodMiniString<string>;
        apiVersion: z.ZodMiniPipe<z.ZodMiniTransform<unknown, unknown>, z.ZodMiniOptional<z.ZodMiniString<string>>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        region: z.ZodMiniString<string>;
    }, z.z.core.$strip>, z.ZodMiniObject<{}, z.z.core.$strip>, z.ZodMiniObject<{}, z.z.core.$strip>, z.ZodMiniObject<{}, z.z.core.$strip>, z.ZodMiniObject<{}, z.z.core.$strip>, z.ZodMiniObject<{}, z.z.core.$strip>, z.ZodMiniObject<{}, z.z.core.$strip>]>;
    enabledForChat: z.ZodMiniBoolean<boolean>;
}, z.z.core.$strip>;
type AIProviderWithoutSensitiveData = z.infer<typeof AIProviderWithoutSensitiveData>;
declare const GetProviderConfigResponse: z.ZodMiniObject<{
    provider: z.ZodMiniEnum<typeof AIProviderName>;
    config: z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        apiKeyHeader: z.ZodMiniString<string>;
        baseUrl: z.ZodMiniString<string>;
        models: z.ZodMiniArray<z.ZodMiniObject<{
            modelId: z.ZodMiniString<string>;
            modelName: z.ZodMiniString<string>;
            modelType: z.ZodMiniEnum<typeof AIProviderModelType>;
        }, z.z.core.$strip>>;
        defaultHeaders: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        accountId: z.ZodMiniString<string>;
        gatewayId: z.ZodMiniString<string>;
        models: z.ZodMiniArray<z.ZodMiniObject<{
            modelId: z.ZodMiniString<string>;
            modelName: z.ZodMiniString<string>;
            modelType: z.ZodMiniEnum<typeof AIProviderModelType>;
        }, z.z.core.$strip>>;
        vertexProject: z.ZodMiniOptional<z.ZodMiniString<string>>;
        vertexRegion: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        resourceName: z.ZodMiniString<string>;
        apiVersion: z.ZodMiniPipe<z.ZodMiniTransform<unknown, unknown>, z.ZodMiniOptional<z.ZodMiniString<string>>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        region: z.ZodMiniString<string>;
    }, z.z.core.$strip>, z.ZodMiniObject<{}, z.z.core.$strip>, z.ZodMiniObject<{}, z.z.core.$strip>, z.ZodMiniObject<{}, z.z.core.$strip>, z.ZodMiniObject<{}, z.z.core.$strip>, z.ZodMiniObject<{}, z.z.core.$strip>, z.ZodMiniObject<{}, z.z.core.$strip>]>;
    auth: z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        apiKey: z.ZodMiniString<string>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        apiKey: z.ZodMiniString<string>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        apiKey: z.ZodMiniString<string>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        apiKey: z.ZodMiniString<string>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        apiKey: z.ZodMiniString<string>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        apiKey: z.ZodMiniString<string>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        apiKey: z.ZodMiniString<string>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        apiKey: z.ZodMiniString<string>;
        apiKeyHash: z.ZodMiniString<string>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        accessKeyId: z.ZodMiniString<string>;
        secretAccessKey: z.ZodMiniString<string>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        apiKey: z.ZodMiniString<string>;
    }, z.z.core.$strip>]>;
    platformId: z.ZodMiniString<string>;
}, z.z.core.$strip>;
type GetProviderConfigResponse = z.infer<typeof GetProviderConfigResponse>;
declare function splitCloudflareGatewayModelId(modelId: string): {
    provider: 'google-vertex-ai';
    publisher: string;
    model: string;
} | {
    provider: string;
    model: string;
    publisher: undefined;
} | {
    provider: undefined;
    model: string;
    publisher: undefined;
};
declare function getEffectiveProviderAndModel({ provider, model, }: {
    provider: string | undefined;
    model: string | undefined;
}): {
    provider: string | undefined;
    model: string | undefined;
};

declare const FileResponseInterface: z.ZodMiniUnion<readonly [z.ZodMiniObject<{
    base64Url: z.ZodMiniString<string>;
    fileName: z.ZodMiniString<string>;
    extension: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    mimeType: z.ZodMiniString<string>;
    url: z.ZodMiniString<string>;
    fileName: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>]>;
type FileResponseInterface = z.infer<typeof FileResponseInterface>;
declare enum HumanInputFormResultTypes {
    FILE = "file",
    MARKDOWN = "markdown"
}
declare function createKeyForFormInput(displayName: string): string;
declare const HumanInputFormResult: z.ZodMiniUnion<readonly [z.ZodMiniObject<{
    type: z.ZodMiniLiteral<HumanInputFormResultTypes.FILE>;
    value: z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        base64Url: z.ZodMiniString<string>;
        fileName: z.ZodMiniString<string>;
        extension: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        mimeType: z.ZodMiniString<string>;
        url: z.ZodMiniString<string>;
        fileName: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<HumanInputFormResultTypes.MARKDOWN>;
    value: z.ZodMiniString<string>;
    files: z.ZodMiniOptional<z.ZodMiniArray<z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        base64Url: z.ZodMiniString<string>;
        fileName: z.ZodMiniString<string>;
        extension: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        mimeType: z.ZodMiniString<string>;
        url: z.ZodMiniString<string>;
        fileName: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>>;
}, z.z.core.$strip>]>;
type HumanInputFormResult = z.infer<typeof HumanInputFormResult>;
declare const ChatFormResponse: z.ZodMiniObject<{
    sessionId: z.ZodMiniString<string>;
    message: z.ZodMiniString<string>;
    files: z.ZodMiniOptional<z.ZodMiniArray<z.ZodMiniString<string>>>;
}, z.z.core.$strip>;
type ChatFormResponse = z.infer<typeof ChatFormResponse>;

declare enum FieldType {
    TEXT = "TEXT",
    NUMBER = "NUMBER",
    DATE = "DATE",
    STATIC_DROPDOWN = "STATIC_DROPDOWN"
}
declare enum TableAutomationTrigger {
    ON_NEW_RECORD = "ON_NEW_RECORD",
    ON_UPDATE_RECORD = "ON_UPDATE_RECORD"
}
declare enum TableAutomationStatus {
    ENABLED = "ENABLED",
    DISABLED = "DISABLED"
}
declare enum TableWebhookEventType {
    RECORD_CREATED = "RECORD_CREATED",
    RECORD_UPDATED = "RECORD_UPDATED",
    RECORD_DELETED = "RECORD_DELETED"
}
declare enum FilterOperator {
    EQ = "eq",
    NEQ = "neq",
    GT = "gt",
    GTE = "gte",
    LT = "lt",
    LTE = "lte",
    CO = "co",
    EXISTS = "exists",
    NOT_EXISTS = "not_exists"
}
declare const Field: z.ZodMiniUnion<readonly [z.ZodMiniObject<{
    name: z.ZodMiniString<string>;
    externalId: z.ZodMiniString<string>;
    type: z.ZodMiniLiteral<FieldType.STATIC_DROPDOWN>;
    tableId: z.ZodMiniString<string>;
    projectId: z.ZodMiniString<string>;
    data: z.ZodMiniObject<{
        options: z.ZodMiniArray<z.ZodMiniObject<{
            value: z.ZodMiniString<string>;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>;
    id: z.ZodMiniString<string>;
    created: z.ZodMiniPipe<z.ZodMiniTransform<unknown, unknown>, z.ZodMiniString<string>>;
    updated: z.ZodMiniPipe<z.ZodMiniTransform<unknown, unknown>, z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    name: z.ZodMiniString<string>;
    externalId: z.ZodMiniString<string>;
    type: z.ZodMiniUnion<readonly [z.ZodMiniLiteral<FieldType.TEXT>, z.ZodMiniLiteral<FieldType.NUMBER>, z.ZodMiniLiteral<FieldType.DATE>]>;
    tableId: z.ZodMiniString<string>;
    projectId: z.ZodMiniString<string>;
    id: z.ZodMiniString<string>;
    created: z.ZodMiniPipe<z.ZodMiniTransform<unknown, unknown>, z.ZodMiniString<string>>;
    updated: z.ZodMiniPipe<z.ZodMiniTransform<unknown, unknown>, z.ZodMiniString<string>>;
}, z.z.core.$strip>]>;
type Field = z.infer<typeof Field>;
declare const Table: z.ZodMiniObject<{
    name: z.ZodMiniString<string>;
    folderId: z.ZodMiniOptional<z.ZodMiniNullable<z.ZodMiniString<string>>>;
    projectId: z.ZodMiniString<string>;
    externalId: z.ZodMiniString<string>;
    status: z.ZodMiniOptional<z.ZodMiniNullable<z.ZodMiniEnum<typeof TableAutomationStatus>>>;
    trigger: z.ZodMiniOptional<z.ZodMiniNullable<z.ZodMiniEnum<typeof TableAutomationTrigger>>>;
    id: z.ZodMiniString<string>;
    created: z.ZodMiniPipe<z.ZodMiniTransform<unknown, unknown>, z.ZodMiniString<string>>;
    updated: z.ZodMiniPipe<z.ZodMiniTransform<unknown, unknown>, z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type Table = z.infer<typeof Table>;
declare const PopulatedRecord: z.ZodMiniObject<{
    tableId: z.ZodMiniString<string>;
    projectId: z.ZodMiniString<string>;
    cells: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniObject<{
        updated: z.ZodMiniString<string>;
        created: z.ZodMiniString<string>;
        value: z.ZodMiniUnknown;
        fieldName: z.ZodMiniString<string>;
    }, z.z.core.$strip>>;
    id: z.ZodMiniString<string>;
    created: z.ZodMiniPipe<z.ZodMiniTransform<unknown, unknown>, z.ZodMiniString<string>>;
    updated: z.ZodMiniPipe<z.ZodMiniTransform<unknown, unknown>, z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type PopulatedRecord = z.infer<typeof PopulatedRecord>;
declare const CreateTableWebhookRequest: z.ZodMiniObject<{
    events: z.ZodMiniArray<z.ZodMiniEnum<typeof TableWebhookEventType>>;
    webhookUrl: z.ZodMiniString<string>;
    flowId: z.ZodMiniString<string>;
}, z.z.core.$strip>;
type CreateTableWebhookRequest = z.infer<typeof CreateTableWebhookRequest>;
declare const ExportTableResponse: z.ZodMiniObject<{
    fields: z.ZodMiniArray<z.ZodMiniObject<{
        id: z.ZodMiniString<string>;
        name: z.ZodMiniString<string>;
    }, z.z.core.$strip>>;
    rows: z.ZodMiniArray<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
    name: z.ZodMiniString<string>;
}, z.z.core.$strip>;
type ExportTableResponse = z.infer<typeof ExportTableResponse>;
declare const ListTablesRequest: z.ZodMiniObject<{
    projectId: z.ZodMiniString<string>;
    limit: z.ZodMiniOptional<z.ZodMiniNumber<unknown>>;
    cursor: z.ZodMiniOptional<z.ZodMiniString<string>>;
    name: z.ZodMiniOptional<z.ZodMiniString<string>>;
    externalIds: z.ZodMiniPipe<z.ZodMiniTransform<any[] | undefined, unknown>, z.ZodMiniOptional<z.ZodMiniArray<z.ZodMiniString<string>>>>;
    folderId: z.ZodMiniOptional<z.ZodMiniString<string>>;
    folderIds: z.ZodMiniPipe<z.ZodMiniTransform<any[] | undefined, unknown>, z.ZodMiniOptional<z.ZodMiniArray<z.ZodMiniString<string>>>>;
}, z.z.core.$strip>;
type ListTablesRequest = z.infer<typeof ListTablesRequest>;
declare const CreateRecordsRequest: z.ZodMiniObject<{
    records: z.ZodMiniArray<z.ZodMiniArray<z.ZodMiniObject<{
        fieldId: z.ZodMiniString<string>;
        value: z.ZodMiniPipe<z.ZodMiniTransform<string | null | undefined, unknown>, z.ZodMiniNullable<z.ZodMiniString<string>>>;
    }, z.z.core.$strip>>>;
    tableId: z.ZodMiniString<string>;
}, z.z.core.$strip>;
type CreateRecordsRequest = z.infer<typeof CreateRecordsRequest>;
declare const UpdateRecordRequest: z.ZodMiniObject<{
    cells: z.ZodMiniOptional<z.ZodMiniArray<z.ZodMiniObject<{
        fieldId: z.ZodMiniString<string>;
        value: z.ZodMiniPipe<z.ZodMiniTransform<string | null | undefined, unknown>, z.ZodMiniNullable<z.ZodMiniString<string>>>;
    }, z.z.core.$strip>>>;
    tableId: z.ZodMiniString<string>;
    agentUpdate: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
}, z.z.core.$strip>;
type UpdateRecordRequest = z.infer<typeof UpdateRecordRequest>;
declare const Filter: z.ZodMiniDiscriminatedUnion<[z.ZodMiniObject<{
    fieldId: z.ZodMiniString<string>;
    operator: z.ZodMiniLiteral<FilterOperator.EQ>;
    value: z.ZodMiniString<string>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    fieldId: z.ZodMiniString<string>;
    operator: z.ZodMiniLiteral<FilterOperator.NEQ>;
    value: z.ZodMiniString<string>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    fieldId: z.ZodMiniString<string>;
    operator: z.ZodMiniLiteral<FilterOperator.GT>;
    value: z.ZodMiniString<string>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    fieldId: z.ZodMiniString<string>;
    operator: z.ZodMiniLiteral<FilterOperator.GTE>;
    value: z.ZodMiniString<string>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    fieldId: z.ZodMiniString<string>;
    operator: z.ZodMiniLiteral<FilterOperator.LT>;
    value: z.ZodMiniString<string>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    fieldId: z.ZodMiniString<string>;
    operator: z.ZodMiniLiteral<FilterOperator.LTE>;
    value: z.ZodMiniString<string>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    fieldId: z.ZodMiniString<string>;
    operator: z.ZodMiniLiteral<FilterOperator.CO>;
    value: z.ZodMiniString<string>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    fieldId: z.ZodMiniString<string>;
    operator: z.ZodMiniLiteral<FilterOperator.EXISTS>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    fieldId: z.ZodMiniString<string>;
    operator: z.ZodMiniLiteral<FilterOperator.NOT_EXISTS>;
}, z.z.core.$strip>], "operator">;
type Filter = z.infer<typeof Filter>;
declare const StaticDropdownEmptyOption: {
    label: string;
    value: string;
};
declare const ListRecordsRequest: z.ZodMiniObject<{
    tableId: z.ZodMiniString<string>;
    limit: z.ZodMiniOptional<z.ZodMiniNumber<unknown>>;
    cursor: z.ZodMiniOptional<z.ZodMiniString<string>>;
    filters: z.ZodMiniPipe<z.ZodMiniTransform<any[] | undefined, unknown>, z.ZodMiniOptional<z.ZodMiniArray<z.ZodMiniDiscriminatedUnion<[z.ZodMiniObject<{
        fieldId: z.ZodMiniString<string>;
        operator: z.ZodMiniLiteral<FilterOperator.EQ>;
        value: z.ZodMiniString<string>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        fieldId: z.ZodMiniString<string>;
        operator: z.ZodMiniLiteral<FilterOperator.NEQ>;
        value: z.ZodMiniString<string>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        fieldId: z.ZodMiniString<string>;
        operator: z.ZodMiniLiteral<FilterOperator.GT>;
        value: z.ZodMiniString<string>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        fieldId: z.ZodMiniString<string>;
        operator: z.ZodMiniLiteral<FilterOperator.GTE>;
        value: z.ZodMiniString<string>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        fieldId: z.ZodMiniString<string>;
        operator: z.ZodMiniLiteral<FilterOperator.LT>;
        value: z.ZodMiniString<string>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        fieldId: z.ZodMiniString<string>;
        operator: z.ZodMiniLiteral<FilterOperator.LTE>;
        value: z.ZodMiniString<string>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        fieldId: z.ZodMiniString<string>;
        operator: z.ZodMiniLiteral<FilterOperator.CO>;
        value: z.ZodMiniString<string>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        fieldId: z.ZodMiniString<string>;
        operator: z.ZodMiniLiteral<FilterOperator.EXISTS>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        fieldId: z.ZodMiniString<string>;
        operator: z.ZodMiniLiteral<FilterOperator.NOT_EXISTS>;
    }, z.z.core.$strip>], "operator">>>>;
}, z.z.core.$strip>;
type ListRecordsRequest = Omit<z.infer<typeof ListRecordsRequest>, 'cursor'> & {
    cursor: Cursor | undefined;
};

declare enum FlowStatus {
    ENABLED = "ENABLED",
    DISABLED = "DISABLED"
}
declare enum FlowTriggerType {
    EMPTY = "EMPTY",
    PIECE = "PIECE_TRIGGER"
}
declare const StopResponse: z.ZodMiniObject<{
    status: z.ZodMiniOptional<z.ZodMiniNumber<number>>;
    body: z.ZodMiniOptional<z.ZodMiniUnknown>;
    headers: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
}, z.z.core.$strip>;
type StopResponse = z.infer<typeof StopResponse>;
declare const Project: z.ZodMiniObject<{
    deleted: z.ZodMiniOptional<z.ZodMiniNullable<z.ZodMiniPipe<z.ZodMiniTransform<unknown, unknown>, z.ZodMiniString<string>>>>;
    ownerId: z.ZodMiniString<string>;
    displayName: z.ZodMiniString<string>;
    platformId: z.ZodMiniString<string>;
    externalId: z.ZodMiniOptional<z.ZodMiniNullable<z.ZodMiniString<string>>>;
    id: z.ZodMiniString<string>;
    created: z.ZodMiniPipe<z.ZodMiniTransform<unknown, unknown>, z.ZodMiniString<string>>;
    updated: z.ZodMiniPipe<z.ZodMiniTransform<unknown, unknown>, z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type Project = z.infer<typeof Project>;
declare const USE_DRAFT_QUERY_PARAM_NAME = "useDraft";
declare const PARENT_RUN_ID_HEADER = "ap-parent-run-id";
declare const FAIL_PARENT_ON_FAILURE_HEADER = "ap-fail-parent-on-failure";
declare const RAW_PAYLOAD_HEADER = "ap-raw-payload";
type PopulatedFlow = {
    id: string;
    externalId?: string;
    status: FlowStatus;
    version: {
        displayName: string;
        trigger: {
            type: FlowTriggerType;
            settings: {
                pieceName?: string;
                input: {
                    exampleData?: unknown;
                } & Record<string, unknown>;
            } & Record<string, unknown>;
        };
    };
};

declare enum McpPropertyType {
    TEXT = "Text",
    BOOLEAN = "Boolean",
    DATE = "Date",
    NUMBER = "Number",
    ARRAY = "Array",
    OBJECT = "Object"
}
declare const McpProperty: z.ZodMiniObject<{
    name: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    type: z.ZodMiniString<string>;
    required: z.ZodMiniBoolean<boolean>;
}, z.z.core.$strip>;
type McpProperty = z.infer<typeof McpProperty>;
declare const McpTrigger: z.ZodMiniObject<{
    pieceName: z.ZodMiniString<string>;
    triggerName: z.ZodMiniString<string>;
    input: z.ZodMiniObject<{
        toolName: z.ZodMiniString<string>;
        toolDescription: z.ZodMiniString<string>;
        inputSchema: z.ZodMiniArray<z.ZodMiniObject<{
            name: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            type: z.ZodMiniString<string>;
            required: z.ZodMiniBoolean<boolean>;
        }, z.z.core.$strip>>;
        returnsResponse: z.ZodMiniBoolean<boolean>;
    }, z.z.core.$strip>;
}, z.z.core.$strip>;
type McpTrigger = z.infer<typeof McpTrigger>;

type ExecuteToolResponse = {
    status: ExecutionToolStatus;
    output?: unknown;
    resolvedInput: Record<string, unknown>;
    errorMessage?: unknown;
};
declare function normalizeToolOutputToExecuteResponse(raw: unknown): ExecuteToolResponse;

type PopulatedFlowSummary = {
    id: string;
    externalId?: string;
    displayName: string;
    status?: string;
    version: {
        id?: string;
        displayName: string;
        valid?: boolean;
    };
};

declare enum PropertyType {
    SHORT_TEXT = "SHORT_TEXT",
    LONG_TEXT = "LONG_TEXT",
    MARKDOWN = "MARKDOWN",
    DROPDOWN = "DROPDOWN",
    STATIC_DROPDOWN = "STATIC_DROPDOWN",
    NUMBER = "NUMBER",
    CHECKBOX = "CHECKBOX",
    OAUTH2 = "OAUTH2",
    SECRET_TEXT = "SECRET_TEXT",
    ARRAY = "ARRAY",
    OBJECT = "OBJECT",
    BASIC_AUTH = "BASIC_AUTH",
    JSON = "JSON",
    MULTI_SELECT_DROPDOWN = "MULTI_SELECT_DROPDOWN",
    STATIC_MULTI_SELECT_DROPDOWN = "STATIC_MULTI_SELECT_DROPDOWN",
    DYNAMIC = "DYNAMIC",
    CUSTOM_AUTH = "CUSTOM_AUTH",
    OIDC = "OIDC",
    DATE_TIME = "DATE_TIME",
    FILE = "FILE",
    CUSTOM = "CUSTOM",
    COLOR = "COLOR"
}

declare class ApFile {
    filename: string;
    data: Buffer;
    extension?: string | undefined;
    constructor(filename: string, data: Buffer, extension?: string | undefined);
    get base64(): string;
}
declare const FileProperty: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.FILE>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type FileProperty<R extends boolean> = BasePropertySchema & TPropertyValue<ApFile, PropertyType.FILE, R>;

declare const BasePropertySchema: z.ZodMiniObject<{
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type BasePropertySchema = z.infer<typeof BasePropertySchema>;
declare const TPropertyValue: <T extends z.ZodMiniType, U extends PropertyType>(_T: T, propertyType: U) => z.ZodMiniObject<{
    type: z.ZodMiniLiteral<U>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
}, z.z.core.$strip>;
type TPropertyValue<T, U extends PropertyType, REQUIRED extends boolean> = {
    valueSchema: T;
    type: U;
    required: REQUIRED;
    defaultValue?: U extends PropertyType.ARRAY ? unknown[] : U extends PropertyType.JSON ? object : U extends PropertyType.CHECKBOX ? boolean : U extends PropertyType.LONG_TEXT ? string : U extends PropertyType.SHORT_TEXT ? string : U extends PropertyType.NUMBER ? number : U extends PropertyType.DROPDOWN ? unknown : U extends PropertyType.MULTI_SELECT_DROPDOWN ? unknown[] : U extends PropertyType.STATIC_MULTI_SELECT_DROPDOWN ? unknown[] : U extends PropertyType.STATIC_DROPDOWN ? unknown : U extends PropertyType.DATE_TIME ? string : U extends PropertyType.FILE ? ApFile : U extends PropertyType.COLOR ? string : unknown;
};

declare const ShortTextProperty: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type ShortTextProperty<R extends boolean> = BasePropertySchema & TPropertyValue<string, PropertyType.SHORT_TEXT, R>;
declare const LongTextProperty: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type LongTextProperty<R extends boolean> = BasePropertySchema & TPropertyValue<string, PropertyType.LONG_TEXT, R>;

declare const BasePieceAuthSchema: z.ZodMiniObject<{
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type BasePieceAuthSchema<AuthValueSchema> = {
    displayName: string;
    description?: string;
    validate?: (params: {
        auth: AuthValueSchema;
        server: Omit<ServerContext, 'token'>;
    }) => Promise<{
        valid: true;
    } | {
        valid: false;
        error: string;
    }>;
};

declare const SecretTextProperty: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type SecretTextProperty<R extends boolean> = BasePieceAuthSchema<string> & TPropertyValue<string, PropertyType.SECRET_TEXT, R>;

declare const DropdownOption: z.ZodMiniObject<{
    label: z.ZodMiniString<string>;
    value: z.ZodMiniUnknown;
}, z.z.core.$strip>;
type DropdownOption<T> = {
    label: string;
    value: T;
};
declare const DropdownState: z.ZodMiniObject<{
    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
    options: z.ZodMiniArray<z.ZodMiniObject<{
        label: z.ZodMiniString<string>;
        value: z.ZodMiniUnknown;
    }, z.z.core.$strip>>;
}, z.z.core.$strip>;
type DropdownState<T> = {
    disabled?: boolean;
    placeholder?: string;
    options: DropdownOption<T>[];
};

declare const StaticDropdownProperty: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    options: z.ZodMiniObject<{
        disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
        options: z.ZodMiniArray<z.ZodMiniObject<{
            label: z.ZodMiniString<string>;
            value: z.ZodMiniUnknown;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type StaticDropdownProperty<T, R extends boolean> = BasePropertySchema & {
    options: DropdownState<T>;
} & TPropertyValue<T, PropertyType.STATIC_DROPDOWN, R>;
declare const StaticMultiSelectDropdownProperty: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    options: z.ZodMiniObject<{
        disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
        options: z.ZodMiniArray<z.ZodMiniObject<{
            label: z.ZodMiniString<string>;
            value: z.ZodMiniUnknown;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type StaticMultiSelectDropdownProperty<T, R extends boolean> = BasePropertySchema & {
    options: DropdownState<T>;
} & TPropertyValue<T[], PropertyType.STATIC_MULTI_SELECT_DROPDOWN, R>;

declare enum OAuth2AuthorizationMethod {
    HEADER = "HEADER",
    BODY = "BODY"
}
declare const OAuthProp: z.ZodMiniUnion<readonly [z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    options: z.ZodMiniObject<{
        disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
        options: z.ZodMiniArray<z.ZodMiniObject<{
            label: z.ZodMiniString<string>;
            value: z.ZodMiniUnknown;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>]>;
type OAuthProp = ShortTextProperty<boolean> | SecretTextProperty<boolean> | StaticDropdownProperty<any, boolean>;
declare const OAuth2Props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    options: z.ZodMiniObject<{
        disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
        options: z.ZodMiniArray<z.ZodMiniObject<{
            label: z.ZodMiniString<string>;
            value: z.ZodMiniUnknown;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>]>>;
type OAuth2Props = {
    [key: string]: OAuthProp;
};
type OAuthPropsValue<T extends OAuth2Props> = StaticPropsValue<T>;
declare const OAuth2ExtraProps: z.ZodMiniObject<{
    props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>>;
    authUrl: z.ZodMiniString<string>;
    tokenUrl: z.ZodMiniString<string>;
    scope: z.ZodMiniArray<z.ZodMiniString<string>>;
    prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
    pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
    pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
    authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
    grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
    extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
}, z.z.core.$strip>;
type OAuth2ExtraProps = {
    props?: OAuth2Props;
    authUrl: string;
    tokenUrl: string;
    scope: string[];
    prompt?: 'none' | 'consent' | 'login' | 'omit';
    pkce?: boolean;
    pkceMethod?: 'plain' | 'S256';
    authorizationMethod?: OAuth2AuthorizationMethod;
    grantType?: OAuth2GrantType | typeof BOTH_CLIENT_CREDENTIALS_AND_AUTHORIZATION_CODE;
    extra?: Record<string, string>;
};
declare const OAuth2PropertyValue: z.ZodMiniObject<{
    access_token: z.ZodMiniString<string>;
    props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>>;
    data: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniAny>;
}, z.z.core.$strip>;
type OAuth2PropertyValue<T extends OAuth2Props = any> = {
    access_token: string;
    props?: OAuthPropsValue<T>;
    data: Record<string, any>;
};
declare const OAuth2Property: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.OAUTH2>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>>;
    authUrl: z.ZodMiniString<string>;
    tokenUrl: z.ZodMiniString<string>;
    scope: z.ZodMiniArray<z.ZodMiniString<string>>;
    prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
    pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
    pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
    authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
    grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
    extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type OAuth2Property<T extends OAuth2Props> = BasePieceAuthSchema<OAuth2PropertyValue<T>> & OAuth2ExtraProps & TPropertyValue<OAuth2PropertyValue<T>, PropertyType.OAUTH2, true>;

declare const BasicAuthPropertyValue: z.ZodMiniObject<{
    username: z.ZodMiniString<string>;
    password: z.ZodMiniString<string>;
}, z.z.core.$strip>;
type BasicAuthPropertyValue = z.infer<typeof BasicAuthPropertyValue>;
declare const BasicAuthProperty: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.BASIC_AUTH>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    username: z.ZodMiniObject<{
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>;
    password: z.ZodMiniObject<{
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type BasicAuthProperty = BasePieceAuthSchema<BasicAuthPropertyValue> & {
    username: {
        displayName: string;
        description?: string;
    };
    password: {
        displayName: string;
        description?: string;
    };
} & TPropertyValue<BasicAuthPropertyValue, PropertyType.BASIC_AUTH, true>;

declare const NumberProperty: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.NUMBER>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type NumberProperty<R extends boolean> = BasePropertySchema & TPropertyValue<number, PropertyType.NUMBER, R>;

declare const CheckboxProperty: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type CheckboxProperty<R extends boolean> = BasePropertySchema & TPropertyValue<boolean, PropertyType.CHECKBOX, R>;

declare const MarkDownProperty: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type MarkDownProperty = BasePropertySchema & TPropertyValue<undefined, PropertyType.MARKDOWN, false> & {
    variant?: MarkdownVariant;
};

type CustomAuthProps = Record<string, ShortTextProperty<boolean> | LongTextProperty<boolean> | SecretTextProperty<boolean> | NumberProperty<boolean> | StaticDropdownProperty<unknown, boolean> | CheckboxProperty<boolean> | MarkDownProperty | StaticMultiSelectDropdownProperty<unknown, boolean>>;
type CustomAuthRefresh<T extends CustomAuthProps> = {
    generate: (params: {
        auth: StaticPropsValue<T>;
        server: Omit<ServerContext, 'token'>;
    }) => Promise<{
        access_token: string;

        expires_in?: number;
    }>;

    defaultExpiresIn?: number;
};
declare const CustomAuthProperty: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.CUSTOM_AUTH>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.NUMBER>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type CustomAuthProperty<T extends CustomAuthProps> = BasePieceAuthSchema<StaticPropsValue<T>> & {
    props: T;
    refresh?: CustomAuthRefresh<T>;
} & TPropertyValue<StaticPropsValue<T>, PropertyType.CUSTOM_AUTH, true>;

type OIDCAuthProps = Record<string, ShortTextProperty<boolean> | LongTextProperty<boolean> | SecretTextProperty<boolean> | NumberProperty<boolean> | StaticDropdownProperty<unknown, boolean> | CheckboxProperty<boolean> | MarkDownProperty | StaticMultiSelectDropdownProperty<unknown, boolean>>;
declare const OIDCProperty: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.OIDC>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.NUMBER>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type OIDCProperty<T extends OIDCAuthProps> = BasePieceAuthSchema<StaticPropsValue<T>> & {
    props: T;
} & TPropertyValue<StaticPropsValue<T>, PropertyType.OIDC, true>;

declare const PieceAuthProperty: z.ZodMiniUnion<readonly [z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.BASIC_AUTH>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    username: z.ZodMiniObject<{
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>;
    password: z.ZodMiniObject<{
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.CUSTOM_AUTH>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.NUMBER>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.OIDC>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.NUMBER>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.OAUTH2>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>>;
    authUrl: z.ZodMiniString<string>;
    tokenUrl: z.ZodMiniString<string>;
    scope: z.ZodMiniArray<z.ZodMiniString<string>>;
    prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
    pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
    pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
    authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
    grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
    extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>]>;
type PieceAuthProperty = BasicAuthProperty | CustomAuthProperty<any> | OIDCProperty<any> | OAuth2Property<any> | SecretTextProperty<boolean>;
type AuthProperties<T> = Omit<Properties$1<T>, 'displayName'> & {
    displayName?: string;
};
type Properties$1<T> = Omit<T, 'valueSchema' | 'type' | 'defaultValidators' | 'defaultProcessors'>;
declare const DEFAULT_CONNECTION_DISPLAY_NAME = "Connection";
/** @deprecated Use ConnectorAuth; this name stays for compatibility. */
declare const PieceAuth: {
    SecretText<R extends boolean>(request: Properties$1<SecretTextProperty<R>>): R extends true ? SecretTextProperty<true> : SecretTextProperty<false>;
    OAuth2<T extends OAuth2Props>(request: AuthProperties<OAuth2Property<T>>): OAuth2Property<T>;
    BasicAuth(request: AuthProperties<BasicAuthProperty>): BasicAuthProperty;
    CustomAuth<T extends CustomAuthProps>(request: AuthProperties<CustomAuthProperty<T>>): CustomAuthProperty<T>;
    OIDC<T extends OIDCAuthProps>(request: AuthProperties<OIDCProperty<T>>): OIDCProperty<T>;
    None(): undefined;
};
type ExtractPieceAuthPropertyTypeForMethods<T extends PieceAuthProperty | PieceAuthProperty[] | undefined> = T extends PieceAuthProperty[] ? T[number] : T extends undefined ? undefined : T;
declare function getAuthPropertyForValue({ authValueType, pieceAuth }: GetAuthPropertyForValue): PieceAuthProperty | undefined;
type GetAuthPropertyForValue = {
    authValueType: AppConnectionType;
    pieceAuth: PieceAuthProperty | PieceAuthProperty[] | undefined;
};

type DynamicDropdownOptions<T, PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined = undefined> = (propsValue: Record<string, unknown> & {
    auth?: PieceAuth extends undefined ? undefined : AppConnectionValueForAuthProperty<Exclude<PieceAuth, undefined>>;
}, ctx: PropertyContext) => Promise<DropdownState<T>>;
declare const DropdownProperty: z.ZodMiniObject<{
    refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
    type: z.ZodMiniLiteral<PropertyType.DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type DropdownProperty<T, R extends boolean, PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined = undefined> = BasePropertySchema & {

    auth: PieceAuth;
    refreshers: string[];
    refreshOnSearch?: boolean;
    options: DynamicDropdownOptions<T, PieceAuth>;
} & TPropertyValue<T, PropertyType.DROPDOWN, R>;
declare const MultiSelectDropdownProperty: z.ZodMiniObject<{
    refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
    type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type MultiSelectDropdownProperty<T, R extends boolean, PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined = undefined> = BasePropertySchema & {

    auth: PieceAuth;
    refreshers: string[];
    refreshOnSearch?: boolean;
    options: DynamicDropdownOptions<T, PieceAuth>;
} & TPropertyValue<T[], PropertyType.MULTI_SELECT_DROPDOWN, R>;

declare const JsonProperty: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.JSON>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type JsonProperty<R extends boolean> = BasePropertySchema & TPropertyValue<Record<string, unknown>, PropertyType.JSON, R>;

declare const ColorProperty: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.COLOR>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type ColorProperty<R extends boolean> = BasePropertySchema & TPropertyValue<string, PropertyType.COLOR, R>;

declare const DateTimeProperty: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type DateTimeProperty<R extends boolean> = BasePropertySchema & TPropertyValue<string, PropertyType.DATE_TIME, R>;

declare const ArraySubProps: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    options: z.ZodMiniObject<{
        disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
        options: z.ZodMiniArray<z.ZodMiniObject<{
            label: z.ZodMiniString<string>;
            value: z.ZodMiniUnknown;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
    type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    options: z.ZodMiniObject<{
        disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
        options: z.ZodMiniArray<z.ZodMiniObject<{
            label: z.ZodMiniString<string>;
            value: z.ZodMiniUnknown;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.NUMBER>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.FILE>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>]>>;
type ArraySubProps<R extends boolean> = Record<string, ShortTextProperty<R> | LongTextProperty<R> | StaticDropdownProperty<unknown, R> | MultiSelectDropdownProperty<unknown, R> | StaticMultiSelectDropdownProperty<unknown, R> | CheckboxProperty<R> | NumberProperty<R> | FileProperty<R> | JsonProperty<R> | ColorProperty<R> | DateTimeProperty<R>>;
declare const ArrayProperty: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.ARRAY>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    properties: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
        type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.NUMBER>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.FILE>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type ArrayProperty<R extends boolean> = BasePropertySchema & {
    properties?: ArraySubProps<R>;
} & TPropertyValue<unknown[], PropertyType.ARRAY, R>;

declare const DynamicProp: z.ZodMiniUnion<readonly [z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    options: z.ZodMiniObject<{
        disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
        options: z.ZodMiniArray<z.ZodMiniObject<{
            label: z.ZodMiniString<string>;
            value: z.ZodMiniUnknown;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.JSON>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.ARRAY>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    properties: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
        type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.NUMBER>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.FILE>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    options: z.ZodMiniObject<{
        disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
        options: z.ZodMiniArray<z.ZodMiniObject<{
            label: z.ZodMiniString<string>;
            value: z.ZodMiniUnknown;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>]>;
type DynamicProp = ShortTextProperty<boolean> | StaticDropdownProperty<any, boolean> | JsonProperty<boolean> | ArrayProperty<boolean> | StaticMultiSelectDropdownProperty<any, boolean>;
declare const DynamicPropsValue: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    options: z.ZodMiniObject<{
        disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
        options: z.ZodMiniArray<z.ZodMiniObject<{
            label: z.ZodMiniString<string>;
            value: z.ZodMiniUnknown;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.JSON>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.ARRAY>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    properties: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
        type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.NUMBER>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.FILE>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    options: z.ZodMiniObject<{
        disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
        options: z.ZodMiniArray<z.ZodMiniObject<{
            label: z.ZodMiniString<string>;
            value: z.ZodMiniUnknown;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>]>>;
type DynamicPropsValue = Record<string, DynamicProp['valueSchema']>;
declare const DynamicProperties: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.DYNAMIC>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type DynamicProperties<R extends boolean, PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined = undefined> = BasePropertySchema & {
    auth: PieceAuth;
    props: DynamicPropertiesOptions<PieceAuth>;
    refreshers: string[];
} & TPropertyValue<DynamicPropsValue, PropertyType.DYNAMIC, R>;
type DynamicPropertiesOptions<PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined = undefined> = (propsValue: Record<string, unknown> & {
    auth?: AppConnectionValueForAuthProperty<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>>;
}, ctx: PropertyContext) => Promise<InputPropertyMap>;

declare const ObjectProperty: z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.OBJECT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type ObjectProperty<R extends boolean> = BasePropertySchema & TPropertyValue<Record<string, unknown>, PropertyType.OBJECT, R>;

declare const CustomProperty: z.ZodMiniObject<{
    code: z.ZodMiniString<string>;
    type: z.ZodMiniLiteral<PropertyType.CUSTOM>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type CustomProperty<R extends boolean> = BasePropertySchema & TPropertyValue<unknown, PropertyType.CUSTOM, R> & {
    code: string;
};
type CustomPropertyCodeFunctionParams = {
    containerId: string;
    value: unknown;
    onChange: (value: unknown) => void;
    isEmbeded: boolean;
    projectId: string;
    property: Pick<CustomProperty<boolean>, 'displayName' | 'description' | 'required'>;
    disabled: boolean;
};

declare const InputProperty: z.ZodMiniUnion<readonly [z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    options: z.ZodMiniObject<{
        disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
        options: z.ZodMiniArray<z.ZodMiniObject<{
            label: z.ZodMiniString<string>;
            value: z.ZodMiniUnknown;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    options: z.ZodMiniObject<{
        disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
        options: z.ZodMiniArray<z.ZodMiniObject<{
            label: z.ZodMiniString<string>;
            value: z.ZodMiniUnknown;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
    type: z.ZodMiniLiteral<PropertyType.DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
    type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.DYNAMIC>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.NUMBER>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.ARRAY>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    properties: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
        type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.NUMBER>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.FILE>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.OBJECT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.JSON>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.FILE>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.COLOR>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>]>;
type InputProperty = ShortTextProperty<boolean> | LongTextProperty<boolean> | MarkDownProperty | CheckboxProperty<boolean> | DropdownProperty<any, boolean, PieceAuthProperty | undefined | PieceAuthProperty[]> | StaticDropdownProperty<any, boolean> | NumberProperty<boolean> | ArrayProperty<boolean> | ObjectProperty<boolean> | JsonProperty<boolean> | MultiSelectDropdownProperty<any, boolean, PieceAuthProperty | undefined | PieceAuthProperty[]> | StaticMultiSelectDropdownProperty<any, boolean> | DynamicProperties<boolean, PieceAuthProperty | PieceAuthProperty[] | undefined> | DateTimeProperty<boolean> | FileProperty<boolean> | CustomProperty<boolean> | ColorProperty<boolean>;
type Properties<T> = Omit<T, 'valueSchema' | 'type' | 'defaultValidators' | 'defaultProcessors'>;
declare const Property: {
    ShortText<R extends boolean>(request: Properties<ShortTextProperty<R>>): R extends true ? ShortTextProperty<true> : ShortTextProperty<false>;
    Checkbox<R extends boolean>(request: Properties<CheckboxProperty<R>>): R extends true ? CheckboxProperty<true> : CheckboxProperty<false>;
    LongText<R extends boolean>(request: Properties<LongTextProperty<R>>): R extends true ? LongTextProperty<true> : LongTextProperty<false>;
    MarkDown(request: {
        value: string;
        variant?: MarkdownVariant;
    }): MarkDownProperty;
    Number<R extends boolean>(request: Properties<NumberProperty<R>>): R extends true ? NumberProperty<true> : NumberProperty<false>;
    Json<R extends boolean>(request: Properties<JsonProperty<R>>): R extends true ? JsonProperty<true> : JsonProperty<false>;
    Array<R extends boolean>(request: Properties<ArrayProperty<R>>): R extends true ? ArrayProperty<true> : ArrayProperty<false>;
    Object<R extends boolean>(request: Properties<ObjectProperty<R>>): R extends true ? ObjectProperty<true> : ObjectProperty<false>;
    Dropdown<T, R extends boolean = boolean, PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined = undefined>(request: Properties<DropdownProperty<T, R, PieceAuth>>): R extends true ? DropdownProperty<T, true, PieceAuth> : DropdownProperty<T, false, PieceAuth>;
    StaticDropdown<T, R extends boolean = boolean>(request: Properties<StaticDropdownProperty<T, R>>): R extends true ? StaticDropdownProperty<T, true> : StaticDropdownProperty<T, false>;
    MultiSelectDropdown<T, R extends boolean = boolean, PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined = undefined>(request: Properties<MultiSelectDropdownProperty<T, R, PieceAuth>>): R extends true ? MultiSelectDropdownProperty<T, true, PieceAuth> : MultiSelectDropdownProperty<T, false, PieceAuth>;
    DynamicProperties<R extends boolean = boolean, PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined = undefined>(request: Properties<DynamicProperties<R, PieceAuth>>): R extends true ? DynamicProperties<true, PieceAuth> : DynamicProperties<false, PieceAuth>;
    StaticMultiSelectDropdown<T, R extends boolean = boolean>(request: Properties<StaticMultiSelectDropdownProperty<T, R>>): R extends true ? StaticMultiSelectDropdownProperty<T, true> : StaticMultiSelectDropdownProperty<T, false>;
    DateTime<R extends boolean>(request: Properties<DateTimeProperty<R>>): R extends true ? DateTimeProperty<true> : DateTimeProperty<false>;
    File<R extends boolean>(request: Properties<FileProperty<R>>): R extends true ? FileProperty<true> : FileProperty<false>;
    Custom<R extends boolean>(request: Omit<Properties<CustomProperty<R>>, "code"> & {

        code: ((ctx: CustomPropertyCodeFunctionParams) => (() => void) | void);
    }): R extends true ? CustomProperty<true> : CustomProperty<false>;
    Color<R extends boolean>(request: Properties<ColorProperty<R>>): R extends true ? ColorProperty<true> : ColorProperty<false>;
};

declare function buildSchema(props: PiecePropertyMap, auth: PieceAuthProperty | PieceAuthProperty[] | undefined, requireAuth?: boolean | undefined): z.ZodMiniObject<{
    [x: string]: z.ZodMiniType<unknown, unknown, z.z.core.$ZodTypeInternals<unknown, unknown>>;
}, z.z.core.$strip>;
declare const piecePropertiesUtils: {
    buildSchema: typeof buildSchema;
};

declare const PieceProperty: z.ZodMiniUnion<readonly [z.ZodMiniUnion<readonly [z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    options: z.ZodMiniObject<{
        disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
        options: z.ZodMiniArray<z.ZodMiniObject<{
            label: z.ZodMiniString<string>;
            value: z.ZodMiniUnknown;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    options: z.ZodMiniObject<{
        disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
        options: z.ZodMiniArray<z.ZodMiniObject<{
            label: z.ZodMiniString<string>;
            value: z.ZodMiniUnknown;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
    type: z.ZodMiniLiteral<PropertyType.DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
    type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.DYNAMIC>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.NUMBER>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.ARRAY>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    properties: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
        type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.NUMBER>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.FILE>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.OBJECT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.JSON>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.FILE>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.COLOR>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>]>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.BASIC_AUTH>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    username: z.ZodMiniObject<{
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>;
    password: z.ZodMiniObject<{
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.CUSTOM_AUTH>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.NUMBER>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.OIDC>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.NUMBER>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.OAUTH2>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>>;
    authUrl: z.ZodMiniString<string>;
    tokenUrl: z.ZodMiniString<string>;
    scope: z.ZodMiniArray<z.ZodMiniString<string>>;
    prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
    pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
    pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
    authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
    grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
    extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>]>]>;
type PieceProperty = InputProperty | PieceAuthProperty;

declare const PiecePropertyMap: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniUnion<readonly [z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    options: z.ZodMiniObject<{
        disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
        options: z.ZodMiniArray<z.ZodMiniObject<{
            label: z.ZodMiniString<string>;
            value: z.ZodMiniUnknown;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    options: z.ZodMiniObject<{
        disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
        options: z.ZodMiniArray<z.ZodMiniObject<{
            label: z.ZodMiniString<string>;
            value: z.ZodMiniUnknown;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
    type: z.ZodMiniLiteral<PropertyType.DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
    type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.DYNAMIC>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.NUMBER>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.ARRAY>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    properties: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
        type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.NUMBER>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.FILE>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.OBJECT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.JSON>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.FILE>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.COLOR>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>]>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.BASIC_AUTH>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    username: z.ZodMiniObject<{
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>;
    password: z.ZodMiniObject<{
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.CUSTOM_AUTH>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.NUMBER>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.OIDC>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.NUMBER>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.OAUTH2>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>>;
    authUrl: z.ZodMiniString<string>;
    tokenUrl: z.ZodMiniString<string>;
    scope: z.ZodMiniArray<z.ZodMiniString<string>>;
    prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
    pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
    pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
    authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
    grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
    extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>]>]>>;
interface PiecePropertyMap {
    [name: string]: PieceProperty;
}

declare const InputPropertyMap: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    options: z.ZodMiniObject<{
        disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
        options: z.ZodMiniArray<z.ZodMiniObject<{
            label: z.ZodMiniString<string>;
            value: z.ZodMiniUnknown;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    options: z.ZodMiniObject<{
        disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
        options: z.ZodMiniArray<z.ZodMiniObject<{
            label: z.ZodMiniString<string>;
            value: z.ZodMiniUnknown;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
    type: z.ZodMiniLiteral<PropertyType.DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
    type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.DYNAMIC>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.NUMBER>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.ARRAY>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    properties: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
        type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.NUMBER>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.FILE>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.OBJECT>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.JSON>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.FILE>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    type: z.ZodMiniLiteral<PropertyType.COLOR>;
    required: z.ZodMiniBoolean<boolean>;
    defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>]>>;
interface InputPropertyMap {
    [name: string]: InputProperty;
}

type PiecePropValueSchema<T extends PieceProperty> = T extends undefined ? undefined : T extends {
    required: true;
} ? T['valueSchema'] : T['valueSchema'] | undefined;
type StaticPropsValue<T extends PiecePropertyMap> = {
    [P in keyof T]: PiecePropValueSchema<T[P]>;
};
type ExecutePropsResult<T extends PropertyType.DROPDOWN | PropertyType.MULTI_SELECT_DROPDOWN | PropertyType.DYNAMIC> = {
    type: T;
    options: T extends PropertyType.DROPDOWN ? DropdownState<unknown> : T extends PropertyType.MULTI_SELECT_DROPDOWN ? DropdownState<unknown> : InputPropertyMap;
};

type BaseContext<PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined, Props extends InputPropertyMap> = {
    flows: FlowsContext;
    step: StepContext;
    auth: AppConnectionValueForAuthProperty<PieceAuth>;
    propsValue: StaticPropsValue<Props>;
    store: Store;
    project: {
        id: ProjectId;
        externalId: () => Promise<string | undefined>;
    };
    connections: ConnectionsManager;
};
type ExtractCustomAuthProps<T> = T extends CustomAuthProperty<infer Props> ? Props : never;
type ExtractOIDCProps<T> = T extends OIDCProperty<infer Props> ? Props : never;
type ExtractOAuth2Props<T> = T extends OAuth2Property<infer Props> ? Props : never;
type AppConnectionValueForAuthProperty<T extends PieceAuthProperty | PieceAuthProperty[] | undefined> = T extends PieceAuthProperty[] ? AppConnectionValueForSingleAuthProperty<T[number]> : T extends PieceAuthProperty ? AppConnectionValueForSingleAuthProperty<T> : T extends undefined ? undefined : never;
type AppConnectionValueForSingleAuthProperty<T extends PieceAuthProperty | undefined> = T extends SecretTextProperty<boolean> ? AppConnectionValue<AppConnectionType.SECRET_TEXT> : T extends BasicAuthProperty ? AppConnectionValue<AppConnectionType.BASIC_AUTH> : T extends CustomAuthProperty<any> ? AppConnectionValue<AppConnectionType.CUSTOM_AUTH, StaticPropsValue<ExtractCustomAuthProps<T>>> : T extends OIDCProperty<any> ? AppConnectionValue<AppConnectionType.OIDC, StaticPropsValue<ExtractOIDCProps<T>>> : T extends OAuth2Property<any> ? AppConnectionValue<AppConnectionType.OAUTH2, StaticPropsValue<ExtractOAuth2Props<T>>> : T extends undefined ? undefined : never;
type AppWebhookTriggerHookContext<PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined, TriggerProps extends InputPropertyMap> = BaseContext<PieceAuth, TriggerProps> & {
    webhookUrl: string;
    payload: TriggerPayload;
    app: {
        createListeners({ events, identifierValue, }: {
            events: string[];
            identifierValue: string;
        }): void;
    };
};
type PollingTriggerHookContext<PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined, TriggerProps extends InputPropertyMap> = BaseContext<PieceAuth, TriggerProps> & {
    server: ServerContext;
    setSchedule(schedule: {
        cronExpression: string;
        timezone?: string;
    }): void;
};
type WebhookTriggerHookContext<PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined, TriggerProps extends InputPropertyMap> = BaseContext<PieceAuth, TriggerProps> & {
    webhookUrl: string;
    payload: TriggerPayload;
    server: ServerContext;
};
type TriggerHookContext<PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined, TriggerProps extends InputPropertyMap, S extends TriggerStrategy> = S extends TriggerStrategy.APP_WEBHOOK ? AppWebhookTriggerHookContext<PieceAuth, TriggerProps> : S extends TriggerStrategy.POLLING ? PollingTriggerHookContext<PieceAuth, TriggerProps> : S extends TriggerStrategy.WEBHOOK ? WebhookTriggerHookContext<PieceAuth, TriggerProps> & {
    server: ServerContext;
} : never;
type TestOrRunHookContext<PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined, TriggerProps extends InputPropertyMap, S extends TriggerStrategy> = TriggerHookContext<PieceAuth, TriggerProps, S> & {
    files: FilesService;
};
type StopHookParams = {
    response: RespondResponse;
};
type RespondHookParams = {
    response: RespondResponse;
};
type StopHook = (params?: StopHookParams) => void;
type RespondHook = (params?: RespondHookParams) => void;

type PauseHookParams = {
    pauseMetadata: PauseMetadata;
};

type PauseHook = (params: {
    pauseMetadata: Omit<DelayPauseMetadata, 'requestIdToReply'> | Omit<WebhookPauseMetadata, 'requestId' | 'requestIdToReply'>;
}) => void;
type FlowsContext = {
    list(params?: ListFlowsContextParams): Promise<SeekPage<PopulatedFlowSummary>>;
    current: {
        id: string;
        version: {
            id: string;
        };
    };
};
type StepContext = {
    name: string;
};
type ListFlowsContextParams = {
    externalIds?: string[];
};
type PropertyContext = {
    server: ServerContext;
    project: {
        id: ProjectId;
        externalId: () => Promise<string | undefined>;
    };
    searchValue?: string;
    flows: FlowsContext;
    connections: ConnectionsManager;
};
type ServerContext = {
    apiUrl: string;
    publicUrl: string;
    token: string;
};
type CreateWaitpointParams = {
    type: 'DELAY' | 'WEBHOOK';
    version?: 'V0' | 'V1';
    resumeDateTime?: string;
    responseToSend?: RespondResponse;
};
type CreateWaitpointResult = {
    id: string;
    resumeUrl: string;
    buildResumeUrl: (params: {
        queryParams: Record<string, string>;
        sync?: boolean;
    }) => string;
};
type CreateWaitpointHook = (params: CreateWaitpointParams) => Promise<CreateWaitpointResult>;
type WaitForWaitpointHook = (waitpointId: string) => void;
type RunContext = {
    id: FlowRunId;
    stop: StopHook;

    pause?: PauseHook;
    respond: RespondHook;
    createWaitpoint: CreateWaitpointHook;
    waitForWaitpoint: WaitForWaitpointHook;
};
type OnStartContext<PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined, TriggerProps extends InputPropertyMap> = Omit<BaseContext<PieceAuth, TriggerProps>, 'flows'> & {
    run: Pick<RunContext, 'id'>;
    payload: unknown;
};
type OutputContext = {
    update: (params: {
        data: {
            [key: string]: unknown;
        };
    }) => Promise<void>;
};
type BaseActionContext<ET extends ExecutionType, PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined, ActionProps extends InputPropertyMap> = BaseContext<PieceAuth, ActionProps> & {
    executionType: ET;
    tags: TagsManager;
    server: ServerContext;
    files: FilesService;
    output: OutputContext;
    agent: AgentContext;
    run: RunContext;

    generateResumeUrl?: (params: {
        queryParams: Record<string, string>;
        sync?: boolean;
    }) => string;
};
type BeginExecutionActionContext<PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined = undefined, ActionProps extends InputPropertyMap = InputPropertyMap> = BaseActionContext<ExecutionType.BEGIN, PieceAuth, ActionProps>;
type ResumeExecutionActionContext<PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined = undefined, ActionProps extends InputPropertyMap = InputPropertyMap> = BaseActionContext<ExecutionType.RESUME, PieceAuth, ActionProps> & {
    resumePayload: ResumePayload;
};
type ActionContext<PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined = undefined, ActionProps extends InputPropertyMap = InputPropertyMap> = BeginExecutionActionContext<PieceAuth, ActionProps> | ResumeExecutionActionContext<PieceAuth, ActionProps>;
type ConstructToolParams = {
    tools: AgentPieceTool[];
    model: LanguageModel;
};
interface AgentContext {
    tools: (params: ConstructToolParams) => Promise<Record<string, Tool>>;
}
interface FilesService {
    write({ fileName, data, }: {
        fileName: string;
        data: Buffer;
    }): Promise<string>;
}
interface ConnectionsManager {
    get(key: string): Promise<AppConnectionValue | Record<string, unknown> | string | null>;
}
interface TagsManager {
    add(params: {
        name: string;
    }): Promise<void>;
}
interface Store {
    put<T>(key: string, value: T, scope?: StoreScope): Promise<T>;
    get<T>(key: string, scope?: StoreScope): Promise<T | null>;
    delete(key: string, scope?: StoreScope): Promise<void>;
}
declare enum StoreScope {
    PROJECT = "COLLECTION",
    FLOW = "FLOW"
}

type FieldFormat = 'email' | 'url' | 'date' | 'datetime' | 'number' | 'boolean' | 'image' | 'html' | 'currency' | 'filesize' | 'duration';
type OutputSchemaField = {
    key: string;
    label?: string;
    value?: string;
    format?: FieldFormat;
    description?: string;
    dynamicKey?: boolean;

    labelKey?: string;
    currency?: string;
    children?: OutputSchemaField[];
    listItems?: OutputSchemaField[];
};
type OutputSchema = {
    fields: OutputSchemaField[];

    itemLabel?: string;
};

declare const DEDUPE_KEY_PROPERTY = "_dedupe_key";
declare enum WebhookRenewStrategy {
    CRON = "CRON",
    NONE = "NONE"
}
type OnStartRunner<PieceAuth extends PieceAuthProperty | undefined, TriggerProps extends InputPropertyMap> = (ctx: OnStartContext<PieceAuth, TriggerProps>) => Promise<unknown | void>;
declare const WebhookRenewConfiguration: z.ZodMiniUnion<readonly [z.ZodMiniObject<{
    strategy: z.ZodMiniLiteral<WebhookRenewStrategy.CRON>;
    cronExpression: z.ZodMiniString<string>;
}, z.z.core.$strip>, z.ZodMiniObject<{
    strategy: z.ZodMiniLiteral<WebhookRenewStrategy.NONE>;
}, z.z.core.$strip>]>;
type WebhookRenewConfiguration = z.infer<typeof WebhookRenewConfiguration>;
interface WebhookResponse {
    status: number;
    body?: unknown;
    headers?: Record<string, string>;
}
type BaseTriggerParams<PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined, TriggerProps extends InputPropertyMap, TS extends TriggerStrategy> = {
    name: string;
    displayName: string;
    description: string;
    requireAuth?: boolean;
    auth?: PieceAuth;
    props: TriggerProps;
    type: TS;
    onEnable: (context: TriggerHookContext<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, TriggerProps, TS>) => Promise<void>;
    onDisable: (context: TriggerHookContext<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, TriggerProps, TS>) => Promise<void>;
    run: (context: TestOrRunHookContext<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, TriggerProps, TS>) => Promise<unknown[]>;
    test?: (context: TestOrRunHookContext<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, TriggerProps, TS>) => Promise<unknown[]>;
    onStart?: OnStartRunner<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, TriggerProps>;
    sampleData: unknown;
    outputSchema?: OutputSchema;
    aiMetadata?: AiMetadata;
};
type WebhookTriggerParams<PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined, TriggerProps extends InputPropertyMap, TS extends TriggerStrategy> = BaseTriggerParams<PieceAuth, TriggerProps, TS> & {
    handshakeConfiguration?: WebhookHandshakeConfiguration;
    onHandshake?: (context: TriggerHookContext<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, TriggerProps, TS>) => Promise<WebhookResponse>;
    renewConfiguration?: WebhookRenewConfiguration;
    onRenew?(context: TriggerHookContext<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, TriggerProps, TS>): Promise<void>;
};
type CreateTriggerParams<PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined, TriggerProps extends InputPropertyMap, TS extends TriggerStrategy> = TS extends TriggerStrategy.WEBHOOK ? WebhookTriggerParams<PieceAuth, TriggerProps, TS> : BaseTriggerParams<PieceAuth, TriggerProps, TS>;
declare class ITrigger<TS extends TriggerStrategy, PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined, TriggerProps extends InputPropertyMap> implements TriggerBase {
    readonly name: string;
    readonly displayName: string;
    readonly description: string;
    readonly requireAuth: boolean;
    readonly props: TriggerProps;
    readonly type: TS;
    readonly handshakeConfiguration: WebhookHandshakeConfiguration;
    readonly onHandshake: (ctx: TriggerHookContext<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, TriggerProps, TS>) => Promise<WebhookResponse>;
    readonly renewConfiguration: WebhookRenewConfiguration;
    readonly onRenew: (ctx: TriggerHookContext<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, TriggerProps, TS>) => Promise<void>;
    readonly onEnable: (ctx: TriggerHookContext<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, TriggerProps, TS>) => Promise<void>;
    readonly onDisable: (ctx: TriggerHookContext<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, TriggerProps, TS>) => Promise<void>;
    readonly onStart: OnStartRunner<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, TriggerProps>;
    readonly run: (ctx: TestOrRunHookContext<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, TriggerProps, TS>) => Promise<unknown[]>;
    readonly test: (ctx: TestOrRunHookContext<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, TriggerProps, TS>) => Promise<unknown[]>;
    readonly sampleData: unknown;
    readonly testStrategy: TriggerTestStrategy;
    readonly outputSchema?: OutputSchema | undefined;
    readonly aiMetadata?: AiMetadata | undefined;
    constructor(name: string, displayName: string, description: string, requireAuth: boolean, props: TriggerProps, type: TS, handshakeConfiguration: WebhookHandshakeConfiguration, onHandshake: (ctx: TriggerHookContext<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, TriggerProps, TS>) => Promise<WebhookResponse>, renewConfiguration: WebhookRenewConfiguration, onRenew: (ctx: TriggerHookContext<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, TriggerProps, TS>) => Promise<void>, onEnable: (ctx: TriggerHookContext<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, TriggerProps, TS>) => Promise<void>, onDisable: (ctx: TriggerHookContext<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, TriggerProps, TS>) => Promise<void>, onStart: OnStartRunner<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, TriggerProps>, run: (ctx: TestOrRunHookContext<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, TriggerProps, TS>) => Promise<unknown[]>, test: (ctx: TestOrRunHookContext<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, TriggerProps, TS>) => Promise<unknown[]>, sampleData: unknown, testStrategy: TriggerTestStrategy, outputSchema?: OutputSchema | undefined, aiMetadata?: AiMetadata | undefined);
}
type Trigger<PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined = any, TriggerProps extends InputPropertyMap = any, S extends TriggerStrategy = any> = ITrigger<S, PieceAuth, TriggerProps>;
declare const createTrigger: <TS extends TriggerStrategy, PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined, TriggerProps extends InputPropertyMap>(params: CreateTriggerParams<PieceAuth, TriggerProps, TS>) => ITrigger<TriggerStrategy.WEBHOOK, PieceAuth, TriggerProps> | ITrigger<TriggerStrategy.POLLING, PieceAuth, TriggerProps> | ITrigger<TriggerStrategy.MANUAL, PieceAuth, TriggerProps> | ITrigger<TriggerStrategy.APP_WEBHOOK, PieceAuth, TriggerProps>;

declare enum ContextVersion {
    V1 = "1",
    V2 = "2"
}
declare const LATEST_CONTEXT_VERSION = ContextVersion.V2;
declare const MINIMUM_SUPPORTED_RELEASE_AFTER_LATEST_CONTEXT_VERSION = "0.82.0";
declare const backwardCompatabilityContextUtils: {
    makeActionContextBackwardCompatible({ context, contextVersion }: MakeActionContextBackwardCompatibleParams): ActionContext<PieceAuthProperty, InputPropertyMap>;
};
type MakeActionContextBackwardCompatibleParams = {
    context: ActionContext<PieceAuthProperty, InputPropertyMap>;
    contextVersion: ContextVersion | undefined;
};

type I18nForPiece = Partial<Record<LocalesEnum, Record<string, string>>> | undefined;
declare const PieceBase: z.ZodMiniObject<{
    id: z.ZodMiniOptional<z.ZodMiniString<string>>;
    name: z.ZodMiniString<string>;
    displayName: z.ZodMiniString<string>;
    logoUrl: z.ZodMiniString<string>;
    description: z.ZodMiniString<string>;
    authors: z.ZodMiniArray<z.ZodMiniString<string>>;
    platformId: z.ZodMiniOptional<z.ZodMiniString<string>>;
    directoryPath: z.ZodMiniOptional<z.ZodMiniString<string>>;
    auth: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.BASIC_AUTH>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        username: z.ZodMiniObject<{
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>;
        password: z.ZodMiniObject<{
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CUSTOM_AUTH>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OIDC>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OAUTH2>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>>;
        authUrl: z.ZodMiniString<string>;
        tokenUrl: z.ZodMiniString<string>;
        scope: z.ZodMiniArray<z.ZodMiniString<string>>;
        prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
        pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
        authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
        grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
        extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>, z.ZodMiniArray<z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.BASIC_AUTH>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        username: z.ZodMiniObject<{
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>;
        password: z.ZodMiniObject<{
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CUSTOM_AUTH>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OIDC>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OAUTH2>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>>;
        authUrl: z.ZodMiniString<string>;
        tokenUrl: z.ZodMiniString<string>;
        scope: z.ZodMiniArray<z.ZodMiniString<string>>;
        prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
        pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
        authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
        grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
        extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>]>>;
    version: z.ZodMiniString<string>;
    categories: z.ZodMiniOptional<z.ZodMiniArray<z.ZodMiniEnum<typeof PieceCategory>>>;
    minimumSupportedRelease: z.ZodMiniOptional<z.ZodMiniString<string>>;
    maximumSupportedRelease: z.ZodMiniOptional<z.ZodMiniString<string>>;
    i18n: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>>;
}, z.z.core.$strip>;
type PieceBase = {
    id?: string;
    name: string;
    displayName: string;
    logoUrl: string;
    description: string;
    platformId?: string;
    authors: string[];
    directoryPath?: string;
    auth?: PieceAuthProperty | PieceAuthProperty[];
    version: string;
    categories?: PieceCategory[];
    minimumSupportedRelease?: string;
    maximumSupportedRelease?: string;
    i18n?: Partial<Record<LocalesEnum, Record<string, string>>>;
    getContextInfo: (() => {
        version: ContextVersion;
    }) | undefined;
};
declare const Audience: z.ZodMiniEnum<{
    human: "human";
    ai: "ai";
    both: "both";
}>;
type Audience = z.infer<typeof Audience>;
declare const AiMetadata: z.ZodMiniObject<{
    description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    idempotent: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
}, z.z.core.$strip>;
type AiMetadata = z.infer<typeof AiMetadata>;
declare const ActionBase: z.ZodMiniObject<{
    name: z.ZodMiniString<string>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniString<string>;
    props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
        type: z.ZodMiniLiteral<PropertyType.DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
        type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.DYNAMIC>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.NUMBER>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.ARRAY>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        properties: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
            type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.FILE>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OBJECT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.JSON>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.FILE>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.COLOR>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.BASIC_AUTH>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        username: z.ZodMiniObject<{
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>;
        password: z.ZodMiniObject<{
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CUSTOM_AUTH>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OIDC>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OAUTH2>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>>;
        authUrl: z.ZodMiniString<string>;
        tokenUrl: z.ZodMiniString<string>;
        scope: z.ZodMiniArray<z.ZodMiniString<string>>;
        prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
        pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
        authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
        grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
        extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>]>>;
    requireAuth: z.ZodMiniBoolean<boolean>;
    errorHandlingOptions: z.ZodMiniOptional<z.ZodMiniObject<{
        retryOnFailure: z.ZodMiniObject<{
            defaultValue: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            hide: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        }, z.z.core.$strip>;
        continueOnFailure: z.ZodMiniObject<{
            defaultValue: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            hide: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        }, z.z.core.$strip>;
    }, z.z.core.$strip>>;
    outputSchema: z.ZodMiniOptional<z.ZodMiniCustom<OutputSchema, OutputSchema>>;
    audience: z.ZodMiniOptional<z.ZodMiniEnum<{
        human: "human";
        ai: "ai";
        both: "both";
    }>>;
    aiMetadata: z.ZodMiniOptional<z.ZodMiniObject<{
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        idempotent: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
    }, z.z.core.$strip>>;
}, z.z.core.$strip>;
type ActionBase = {
    name: string;
    displayName: string;
    description: string;
    props: PiecePropertyMap;
    requireAuth: boolean;
    errorHandlingOptions?: ErrorHandlingOptionsParam;
    outputSchema?: OutputSchema;
    audience?: Audience;
    aiMetadata?: AiMetadata;
};
declare const TriggerBase: z.ZodMiniObject<{
    name: z.ZodMiniString<string>;
    displayName: z.ZodMiniString<string>;
    description: z.ZodMiniString<string>;
    props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        options: z.ZodMiniObject<{
            disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
            options: z.ZodMiniArray<z.ZodMiniObject<{
                label: z.ZodMiniString<string>;
                value: z.ZodMiniUnknown;
            }, z.z.core.$strip>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
        type: z.ZodMiniLiteral<PropertyType.DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
        type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.DYNAMIC>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.NUMBER>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.ARRAY>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        properties: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
            type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.FILE>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OBJECT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.JSON>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.FILE>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.COLOR>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.BASIC_AUTH>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        username: z.ZodMiniObject<{
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>;
        password: z.ZodMiniObject<{
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CUSTOM_AUTH>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OIDC>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OAUTH2>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>>;
        authUrl: z.ZodMiniString<string>;
        tokenUrl: z.ZodMiniString<string>;
        scope: z.ZodMiniArray<z.ZodMiniString<string>>;
        prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
        pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
        authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
        grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
        extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>]>>;
    errorHandlingOptions: z.ZodMiniOptional<z.ZodMiniObject<{
        retryOnFailure: z.ZodMiniObject<{
            defaultValue: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            hide: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        }, z.z.core.$strip>;
        continueOnFailure: z.ZodMiniObject<{
            defaultValue: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            hide: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        }, z.z.core.$strip>;
    }, z.z.core.$strip>>;
    type: z.ZodMiniEnum<typeof TriggerStrategy>;
    sampleData: z.ZodMiniUnknown;
    handshakeConfiguration: z.ZodMiniOptional<z.ZodMiniCustom<{
        strategy: WebhookHandshakeStrategy;
        paramName?: string | undefined;
    }, {
        strategy: WebhookHandshakeStrategy;
        paramName?: string | undefined;
    }>>;
    renewConfiguration: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        strategy: z.ZodMiniLiteral<WebhookRenewStrategy.CRON>;
        cronExpression: z.ZodMiniString<string>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        strategy: z.ZodMiniLiteral<WebhookRenewStrategy.NONE>;
    }, z.z.core.$strip>]>>;
    testStrategy: z.ZodMiniEnum<typeof TriggerTestStrategy>;
    outputSchema: z.ZodMiniOptional<z.ZodMiniCustom<OutputSchema, OutputSchema>>;
    aiMetadata: z.ZodMiniOptional<z.ZodMiniObject<{
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        idempotent: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
    }, z.z.core.$strip>>;
}, z.z.core.$strip>;
type TriggerBase = Omit<ActionBase, 'audience'> & {
    type: TriggerStrategy;
    sampleData: unknown;
    handshakeConfiguration?: WebhookHandshakeConfiguration;
    renewConfiguration?: WebhookRenewConfiguration;
    testStrategy: TriggerTestStrategy;
};
declare const PieceMetadata: z.ZodMiniObject<{
    actions: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniObject<{
        name: z.ZodMiniString<string>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniString<string>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
            type: z.ZodMiniLiteral<PropertyType.DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
            type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.DYNAMIC>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.ARRAY>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            properties: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
                type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.NUMBER>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.FILE>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.OBJECT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.JSON>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.FILE>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.COLOR>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.BASIC_AUTH>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            username: z.ZodMiniObject<{
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>;
            password: z.ZodMiniObject<{
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CUSTOM_AUTH>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.NUMBER>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.OIDC>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.NUMBER>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.OAUTH2>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>>;
            authUrl: z.ZodMiniString<string>;
            tokenUrl: z.ZodMiniString<string>;
            scope: z.ZodMiniArray<z.ZodMiniString<string>>;
            prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
            pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
            authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
            grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
            extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>]>>;
        requireAuth: z.ZodMiniBoolean<boolean>;
        errorHandlingOptions: z.ZodMiniOptional<z.ZodMiniObject<{
            retryOnFailure: z.ZodMiniObject<{
                defaultValue: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                hide: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            }, z.z.core.$strip>;
            continueOnFailure: z.ZodMiniObject<{
                defaultValue: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                hide: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            }, z.z.core.$strip>;
        }, z.z.core.$strip>>;
        outputSchema: z.ZodMiniOptional<z.ZodMiniCustom<OutputSchema, OutputSchema>>;
        audience: z.ZodMiniOptional<z.ZodMiniEnum<{
            human: "human";
            ai: "ai";
            both: "both";
        }>>;
        aiMetadata: z.ZodMiniOptional<z.ZodMiniObject<{
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            idempotent: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>>;
    triggers: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniObject<{
        name: z.ZodMiniString<string>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniString<string>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
            type: z.ZodMiniLiteral<PropertyType.DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
            type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.DYNAMIC>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.ARRAY>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            properties: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
                type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.NUMBER>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.FILE>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.OBJECT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.JSON>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.FILE>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.COLOR>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.BASIC_AUTH>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            username: z.ZodMiniObject<{
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>;
            password: z.ZodMiniObject<{
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CUSTOM_AUTH>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.NUMBER>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.OIDC>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.NUMBER>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.OAUTH2>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>>;
            authUrl: z.ZodMiniString<string>;
            tokenUrl: z.ZodMiniString<string>;
            scope: z.ZodMiniArray<z.ZodMiniString<string>>;
            prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
            pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
            authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
            grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
            extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>]>>;
        errorHandlingOptions: z.ZodMiniOptional<z.ZodMiniObject<{
            retryOnFailure: z.ZodMiniObject<{
                defaultValue: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                hide: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            }, z.z.core.$strip>;
            continueOnFailure: z.ZodMiniObject<{
                defaultValue: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                hide: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            }, z.z.core.$strip>;
        }, z.z.core.$strip>>;
        type: z.ZodMiniEnum<typeof TriggerStrategy>;
        sampleData: z.ZodMiniUnknown;
        handshakeConfiguration: z.ZodMiniOptional<z.ZodMiniCustom<{
            strategy: WebhookHandshakeStrategy;
            paramName?: string | undefined;
        }, {
            strategy: WebhookHandshakeStrategy;
            paramName?: string | undefined;
        }>>;
        renewConfiguration: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            strategy: z.ZodMiniLiteral<WebhookRenewStrategy.CRON>;
            cronExpression: z.ZodMiniString<string>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            strategy: z.ZodMiniLiteral<WebhookRenewStrategy.NONE>;
        }, z.z.core.$strip>]>>;
        testStrategy: z.ZodMiniEnum<typeof TriggerTestStrategy>;
        outputSchema: z.ZodMiniOptional<z.ZodMiniCustom<OutputSchema, OutputSchema>>;
        aiMetadata: z.ZodMiniOptional<z.ZodMiniObject<{
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            idempotent: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>>;
    id: z.ZodMiniOptional<z.ZodMiniString<string>>;
    name: z.ZodMiniString<string>;
    displayName: z.ZodMiniString<string>;
    logoUrl: z.ZodMiniString<string>;
    description: z.ZodMiniString<string>;
    authors: z.ZodMiniArray<z.ZodMiniString<string>>;
    platformId: z.ZodMiniOptional<z.ZodMiniString<string>>;
    directoryPath: z.ZodMiniOptional<z.ZodMiniString<string>>;
    auth: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.BASIC_AUTH>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        username: z.ZodMiniObject<{
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>;
        password: z.ZodMiniObject<{
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CUSTOM_AUTH>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OIDC>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OAUTH2>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>>;
        authUrl: z.ZodMiniString<string>;
        tokenUrl: z.ZodMiniString<string>;
        scope: z.ZodMiniArray<z.ZodMiniString<string>>;
        prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
        pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
        authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
        grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
        extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>, z.ZodMiniArray<z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.BASIC_AUTH>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        username: z.ZodMiniObject<{
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>;
        password: z.ZodMiniObject<{
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CUSTOM_AUTH>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OIDC>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OAUTH2>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>>;
        authUrl: z.ZodMiniString<string>;
        tokenUrl: z.ZodMiniString<string>;
        scope: z.ZodMiniArray<z.ZodMiniString<string>>;
        prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
        pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
        authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
        grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
        extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>]>>;
    version: z.ZodMiniString<string>;
    categories: z.ZodMiniOptional<z.ZodMiniArray<z.ZodMiniEnum<typeof PieceCategory>>>;
    minimumSupportedRelease: z.ZodMiniOptional<z.ZodMiniString<string>>;
    maximumSupportedRelease: z.ZodMiniOptional<z.ZodMiniString<string>>;
    i18n: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>>;
}, z.z.core.$strip>;
type PieceMetadata = Omit<PieceBase, 'getContextInfo'> & {
    actions: Record<string, ActionBase>;
    triggers: Record<string, TriggerBase>;
    contextInfo: {
        version: ContextVersion;
    } | undefined;
};
declare const PieceMetadataSummary: z.ZodMiniObject<{
    actions: z.ZodMiniNumber<number>;
    triggers: z.ZodMiniNumber<number>;
    suggestedActions: z.ZodMiniOptional<z.ZodMiniArray<z.ZodMiniObject<{
        name: z.ZodMiniString<string>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniString<string>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
            type: z.ZodMiniLiteral<PropertyType.DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
            type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.DYNAMIC>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.ARRAY>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            properties: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
                type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.NUMBER>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.FILE>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.OBJECT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.JSON>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.FILE>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.COLOR>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.BASIC_AUTH>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            username: z.ZodMiniObject<{
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>;
            password: z.ZodMiniObject<{
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CUSTOM_AUTH>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.NUMBER>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.OIDC>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.NUMBER>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.OAUTH2>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>>;
            authUrl: z.ZodMiniString<string>;
            tokenUrl: z.ZodMiniString<string>;
            scope: z.ZodMiniArray<z.ZodMiniString<string>>;
            prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
            pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
            authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
            grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
            extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>]>>;
        errorHandlingOptions: z.ZodMiniOptional<z.ZodMiniObject<{
            retryOnFailure: z.ZodMiniObject<{
                defaultValue: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                hide: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            }, z.z.core.$strip>;
            continueOnFailure: z.ZodMiniObject<{
                defaultValue: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                hide: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            }, z.z.core.$strip>;
        }, z.z.core.$strip>>;
        type: z.ZodMiniEnum<typeof TriggerStrategy>;
        sampleData: z.ZodMiniUnknown;
        handshakeConfiguration: z.ZodMiniOptional<z.ZodMiniCustom<{
            strategy: WebhookHandshakeStrategy;
            paramName?: string | undefined;
        }, {
            strategy: WebhookHandshakeStrategy;
            paramName?: string | undefined;
        }>>;
        renewConfiguration: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            strategy: z.ZodMiniLiteral<WebhookRenewStrategy.CRON>;
            cronExpression: z.ZodMiniString<string>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            strategy: z.ZodMiniLiteral<WebhookRenewStrategy.NONE>;
        }, z.z.core.$strip>]>>;
        testStrategy: z.ZodMiniEnum<typeof TriggerTestStrategy>;
        outputSchema: z.ZodMiniOptional<z.ZodMiniCustom<OutputSchema, OutputSchema>>;
        aiMetadata: z.ZodMiniOptional<z.ZodMiniObject<{
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            idempotent: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>>>;
    suggestedTriggers: z.ZodMiniOptional<z.ZodMiniArray<z.ZodMiniObject<{
        name: z.ZodMiniString<string>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniString<string>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
            type: z.ZodMiniLiteral<PropertyType.DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
            type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.DYNAMIC>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.ARRAY>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            properties: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
                type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.NUMBER>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.FILE>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.OBJECT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.JSON>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.FILE>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.COLOR>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.BASIC_AUTH>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            username: z.ZodMiniObject<{
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>;
            password: z.ZodMiniObject<{
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CUSTOM_AUTH>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.NUMBER>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.OIDC>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.NUMBER>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.OAUTH2>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>>;
            authUrl: z.ZodMiniString<string>;
            tokenUrl: z.ZodMiniString<string>;
            scope: z.ZodMiniArray<z.ZodMiniString<string>>;
            prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
            pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
            authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
            grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
            extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>]>>;
        requireAuth: z.ZodMiniBoolean<boolean>;
        errorHandlingOptions: z.ZodMiniOptional<z.ZodMiniObject<{
            retryOnFailure: z.ZodMiniObject<{
                defaultValue: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                hide: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            }, z.z.core.$strip>;
            continueOnFailure: z.ZodMiniObject<{
                defaultValue: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                hide: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            }, z.z.core.$strip>;
        }, z.z.core.$strip>>;
        outputSchema: z.ZodMiniOptional<z.ZodMiniCustom<OutputSchema, OutputSchema>>;
        audience: z.ZodMiniOptional<z.ZodMiniEnum<{
            human: "human";
            ai: "ai";
            both: "both";
        }>>;
        aiMetadata: z.ZodMiniOptional<z.ZodMiniObject<{
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            idempotent: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>>>;
    id: z.ZodMiniOptional<z.ZodMiniString<string>>;
    name: z.ZodMiniString<string>;
    displayName: z.ZodMiniString<string>;
    logoUrl: z.ZodMiniString<string>;
    description: z.ZodMiniString<string>;
    authors: z.ZodMiniArray<z.ZodMiniString<string>>;
    platformId: z.ZodMiniOptional<z.ZodMiniString<string>>;
    directoryPath: z.ZodMiniOptional<z.ZodMiniString<string>>;
    auth: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.BASIC_AUTH>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        username: z.ZodMiniObject<{
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>;
        password: z.ZodMiniObject<{
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CUSTOM_AUTH>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OIDC>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OAUTH2>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>>;
        authUrl: z.ZodMiniString<string>;
        tokenUrl: z.ZodMiniString<string>;
        scope: z.ZodMiniArray<z.ZodMiniString<string>>;
        prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
        pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
        authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
        grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
        extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>, z.ZodMiniArray<z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.BASIC_AUTH>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        username: z.ZodMiniObject<{
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>;
        password: z.ZodMiniObject<{
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CUSTOM_AUTH>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OIDC>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OAUTH2>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>>;
        authUrl: z.ZodMiniString<string>;
        tokenUrl: z.ZodMiniString<string>;
        scope: z.ZodMiniArray<z.ZodMiniString<string>>;
        prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
        pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
        authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
        grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
        extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>]>>;
    version: z.ZodMiniString<string>;
    categories: z.ZodMiniOptional<z.ZodMiniArray<z.ZodMiniEnum<typeof PieceCategory>>>;
    minimumSupportedRelease: z.ZodMiniOptional<z.ZodMiniString<string>>;
    maximumSupportedRelease: z.ZodMiniOptional<z.ZodMiniString<string>>;
    i18n: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>>;
}, z.z.core.$strip>;
type PieceMetadataSummary = Omit<PieceMetadata, "actions" | "triggers"> & {
    actions: number;
    triggers: number;
    suggestedActions?: ActionBase[];
    suggestedTriggers?: TriggerBase[];
};
declare const PiecePackageMetadata: z.ZodMiniObject<{
    projectUsage: z.ZodMiniNumber<number>;
    tags: z.ZodMiniOptional<z.ZodMiniArray<z.ZodMiniString<string>>>;
    pieceType: z.ZodMiniEnum<typeof PieceType>;
    packageType: z.ZodMiniEnum<typeof PackageType>;
    platformId: z.ZodMiniOptional<z.ZodMiniString<string>>;
    archiveId: z.ZodMiniOptional<z.ZodMiniString<string>>;
}, z.z.core.$strip>;
type PiecePackageMetadata = z.infer<typeof PiecePackageMetadata>;
declare const PieceMetadataModel: z.ZodMiniObject<{
    projectUsage: z.ZodMiniNumber<number>;
    tags: z.ZodMiniOptional<z.ZodMiniArray<z.ZodMiniString<string>>>;
    pieceType: z.ZodMiniEnum<typeof PieceType>;
    packageType: z.ZodMiniEnum<typeof PackageType>;
    platformId: z.ZodMiniOptional<z.ZodMiniString<string>>;
    archiveId: z.ZodMiniOptional<z.ZodMiniString<string>>;
    actions: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniObject<{
        name: z.ZodMiniString<string>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniString<string>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
            type: z.ZodMiniLiteral<PropertyType.DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
            type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.DYNAMIC>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.ARRAY>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            properties: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
                type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.NUMBER>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.FILE>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.OBJECT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.JSON>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.FILE>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.COLOR>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.BASIC_AUTH>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            username: z.ZodMiniObject<{
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>;
            password: z.ZodMiniObject<{
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CUSTOM_AUTH>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.NUMBER>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.OIDC>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.NUMBER>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.OAUTH2>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>>;
            authUrl: z.ZodMiniString<string>;
            tokenUrl: z.ZodMiniString<string>;
            scope: z.ZodMiniArray<z.ZodMiniString<string>>;
            prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
            pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
            authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
            grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
            extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>]>>;
        requireAuth: z.ZodMiniBoolean<boolean>;
        errorHandlingOptions: z.ZodMiniOptional<z.ZodMiniObject<{
            retryOnFailure: z.ZodMiniObject<{
                defaultValue: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                hide: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            }, z.z.core.$strip>;
            continueOnFailure: z.ZodMiniObject<{
                defaultValue: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                hide: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            }, z.z.core.$strip>;
        }, z.z.core.$strip>>;
        outputSchema: z.ZodMiniOptional<z.ZodMiniCustom<OutputSchema, OutputSchema>>;
        audience: z.ZodMiniOptional<z.ZodMiniEnum<{
            human: "human";
            ai: "ai";
            both: "both";
        }>>;
        aiMetadata: z.ZodMiniOptional<z.ZodMiniObject<{
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            idempotent: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>>;
    triggers: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniObject<{
        name: z.ZodMiniString<string>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniString<string>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
            type: z.ZodMiniLiteral<PropertyType.DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
            type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.DYNAMIC>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.ARRAY>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            properties: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
                type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.NUMBER>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.FILE>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.OBJECT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.JSON>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.FILE>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.COLOR>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.BASIC_AUTH>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            username: z.ZodMiniObject<{
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>;
            password: z.ZodMiniObject<{
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CUSTOM_AUTH>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.NUMBER>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.OIDC>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.NUMBER>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.OAUTH2>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>>;
            authUrl: z.ZodMiniString<string>;
            tokenUrl: z.ZodMiniString<string>;
            scope: z.ZodMiniArray<z.ZodMiniString<string>>;
            prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
            pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
            authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
            grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
            extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>]>>;
        errorHandlingOptions: z.ZodMiniOptional<z.ZodMiniObject<{
            retryOnFailure: z.ZodMiniObject<{
                defaultValue: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                hide: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            }, z.z.core.$strip>;
            continueOnFailure: z.ZodMiniObject<{
                defaultValue: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                hide: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            }, z.z.core.$strip>;
        }, z.z.core.$strip>>;
        type: z.ZodMiniEnum<typeof TriggerStrategy>;
        sampleData: z.ZodMiniUnknown;
        handshakeConfiguration: z.ZodMiniOptional<z.ZodMiniCustom<{
            strategy: WebhookHandshakeStrategy;
            paramName?: string | undefined;
        }, {
            strategy: WebhookHandshakeStrategy;
            paramName?: string | undefined;
        }>>;
        renewConfiguration: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            strategy: z.ZodMiniLiteral<WebhookRenewStrategy.CRON>;
            cronExpression: z.ZodMiniString<string>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            strategy: z.ZodMiniLiteral<WebhookRenewStrategy.NONE>;
        }, z.z.core.$strip>]>>;
        testStrategy: z.ZodMiniEnum<typeof TriggerTestStrategy>;
        outputSchema: z.ZodMiniOptional<z.ZodMiniCustom<OutputSchema, OutputSchema>>;
        aiMetadata: z.ZodMiniOptional<z.ZodMiniObject<{
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            idempotent: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>>;
    id: z.ZodMiniOptional<z.ZodMiniString<string>>;
    name: z.ZodMiniString<string>;
    displayName: z.ZodMiniString<string>;
    logoUrl: z.ZodMiniString<string>;
    description: z.ZodMiniString<string>;
    authors: z.ZodMiniArray<z.ZodMiniString<string>>;
    directoryPath: z.ZodMiniOptional<z.ZodMiniString<string>>;
    auth: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.BASIC_AUTH>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        username: z.ZodMiniObject<{
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>;
        password: z.ZodMiniObject<{
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CUSTOM_AUTH>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OIDC>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OAUTH2>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>>;
        authUrl: z.ZodMiniString<string>;
        tokenUrl: z.ZodMiniString<string>;
        scope: z.ZodMiniArray<z.ZodMiniString<string>>;
        prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
        pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
        authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
        grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
        extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>, z.ZodMiniArray<z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.BASIC_AUTH>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        username: z.ZodMiniObject<{
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>;
        password: z.ZodMiniObject<{
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CUSTOM_AUTH>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OIDC>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OAUTH2>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>>;
        authUrl: z.ZodMiniString<string>;
        tokenUrl: z.ZodMiniString<string>;
        scope: z.ZodMiniArray<z.ZodMiniString<string>>;
        prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
        pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
        authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
        grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
        extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>]>>;
    version: z.ZodMiniString<string>;
    categories: z.ZodMiniOptional<z.ZodMiniArray<z.ZodMiniEnum<typeof PieceCategory>>>;
    minimumSupportedRelease: z.ZodMiniOptional<z.ZodMiniString<string>>;
    maximumSupportedRelease: z.ZodMiniOptional<z.ZodMiniString<string>>;
    i18n: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>>;
}, z.z.core.$strip>;
type PieceMetadataModel = PieceMetadata & PiecePackageMetadata;
declare const PieceMetadataModelSummary: z.ZodMiniObject<{
    projectUsage: z.ZodMiniNumber<number>;
    tags: z.ZodMiniOptional<z.ZodMiniArray<z.ZodMiniString<string>>>;
    pieceType: z.ZodMiniEnum<typeof PieceType>;
    packageType: z.ZodMiniEnum<typeof PackageType>;
    platformId: z.ZodMiniOptional<z.ZodMiniString<string>>;
    archiveId: z.ZodMiniOptional<z.ZodMiniString<string>>;
    actions: z.ZodMiniNumber<number>;
    triggers: z.ZodMiniNumber<number>;
    suggestedActions: z.ZodMiniOptional<z.ZodMiniArray<z.ZodMiniObject<{
        name: z.ZodMiniString<string>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniString<string>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
            type: z.ZodMiniLiteral<PropertyType.DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
            type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.DYNAMIC>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.ARRAY>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            properties: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
                type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.NUMBER>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.FILE>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.OBJECT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.JSON>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.FILE>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.COLOR>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.BASIC_AUTH>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            username: z.ZodMiniObject<{
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>;
            password: z.ZodMiniObject<{
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CUSTOM_AUTH>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.NUMBER>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.OIDC>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.NUMBER>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.OAUTH2>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>>;
            authUrl: z.ZodMiniString<string>;
            tokenUrl: z.ZodMiniString<string>;
            scope: z.ZodMiniArray<z.ZodMiniString<string>>;
            prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
            pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
            authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
            grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
            extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>]>>;
        errorHandlingOptions: z.ZodMiniOptional<z.ZodMiniObject<{
            retryOnFailure: z.ZodMiniObject<{
                defaultValue: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                hide: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            }, z.z.core.$strip>;
            continueOnFailure: z.ZodMiniObject<{
                defaultValue: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                hide: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            }, z.z.core.$strip>;
        }, z.z.core.$strip>>;
        type: z.ZodMiniEnum<typeof TriggerStrategy>;
        sampleData: z.ZodMiniUnknown;
        handshakeConfiguration: z.ZodMiniOptional<z.ZodMiniCustom<{
            strategy: WebhookHandshakeStrategy;
            paramName?: string | undefined;
        }, {
            strategy: WebhookHandshakeStrategy;
            paramName?: string | undefined;
        }>>;
        renewConfiguration: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            strategy: z.ZodMiniLiteral<WebhookRenewStrategy.CRON>;
            cronExpression: z.ZodMiniString<string>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            strategy: z.ZodMiniLiteral<WebhookRenewStrategy.NONE>;
        }, z.z.core.$strip>]>>;
        testStrategy: z.ZodMiniEnum<typeof TriggerTestStrategy>;
        outputSchema: z.ZodMiniOptional<z.ZodMiniCustom<OutputSchema, OutputSchema>>;
        aiMetadata: z.ZodMiniOptional<z.ZodMiniObject<{
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            idempotent: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>>>;
    suggestedTriggers: z.ZodMiniOptional<z.ZodMiniArray<z.ZodMiniObject<{
        name: z.ZodMiniString<string>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniString<string>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
            type: z.ZodMiniLiteral<PropertyType.DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
            type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.DYNAMIC>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.ARRAY>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            properties: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                refreshers: z.ZodMiniArray<z.ZodMiniString<string>>;
                type: z.ZodMiniLiteral<PropertyType.MULTI_SELECT_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.NUMBER>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.FILE>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.OBJECT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.JSON>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.DATE_TIME>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.FILE>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.COLOR>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.BASIC_AUTH>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            username: z.ZodMiniObject<{
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>;
            password: z.ZodMiniObject<{
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CUSTOM_AUTH>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.NUMBER>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.OIDC>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.NUMBER>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.OAUTH2>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>, z.ZodMiniObject<{
                type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
                required: z.ZodMiniBoolean<boolean>;
                defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
                options: z.ZodMiniObject<{
                    disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                    placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                    options: z.ZodMiniArray<z.ZodMiniObject<{
                        label: z.ZodMiniString<string>;
                        value: z.ZodMiniUnknown;
                    }, z.z.core.$strip>>;
                }, z.z.core.$strip>;
                displayName: z.ZodMiniString<string>;
                description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            }, z.z.core.$strip>]>>>;
            authUrl: z.ZodMiniString<string>;
            tokenUrl: z.ZodMiniString<string>;
            scope: z.ZodMiniArray<z.ZodMiniString<string>>;
            prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
            pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
            authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
            grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
            extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>]>>;
        requireAuth: z.ZodMiniBoolean<boolean>;
        errorHandlingOptions: z.ZodMiniOptional<z.ZodMiniObject<{
            retryOnFailure: z.ZodMiniObject<{
                defaultValue: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                hide: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            }, z.z.core.$strip>;
            continueOnFailure: z.ZodMiniObject<{
                defaultValue: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                hide: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
            }, z.z.core.$strip>;
        }, z.z.core.$strip>>;
        outputSchema: z.ZodMiniOptional<z.ZodMiniCustom<OutputSchema, OutputSchema>>;
        audience: z.ZodMiniOptional<z.ZodMiniEnum<{
            human: "human";
            ai: "ai";
            both: "both";
        }>>;
        aiMetadata: z.ZodMiniOptional<z.ZodMiniObject<{
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
            idempotent: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        }, z.z.core.$strip>>;
    }, z.z.core.$strip>>>;
    id: z.ZodMiniOptional<z.ZodMiniString<string>>;
    name: z.ZodMiniString<string>;
    displayName: z.ZodMiniString<string>;
    logoUrl: z.ZodMiniString<string>;
    description: z.ZodMiniString<string>;
    authors: z.ZodMiniArray<z.ZodMiniString<string>>;
    directoryPath: z.ZodMiniOptional<z.ZodMiniString<string>>;
    auth: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.BASIC_AUTH>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        username: z.ZodMiniObject<{
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>;
        password: z.ZodMiniObject<{
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CUSTOM_AUTH>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OIDC>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OAUTH2>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>>;
        authUrl: z.ZodMiniString<string>;
        tokenUrl: z.ZodMiniString<string>;
        scope: z.ZodMiniArray<z.ZodMiniString<string>>;
        prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
        pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
        authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
        grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
        extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>, z.ZodMiniArray<z.ZodMiniUnion<readonly [z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.BASIC_AUTH>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        username: z.ZodMiniObject<{
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>;
        password: z.ZodMiniObject<{
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.CUSTOM_AUTH>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OIDC>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.LONG_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.NUMBER>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.CHECKBOX>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_MULTI_SELECT_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.MARKDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.OAUTH2>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        props: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniUnion<readonly [z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SHORT_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>, z.ZodMiniObject<{
            type: z.ZodMiniLiteral<PropertyType.STATIC_DROPDOWN>;
            required: z.ZodMiniBoolean<boolean>;
            defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
            options: z.ZodMiniObject<{
                disabled: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
                placeholder: z.ZodMiniOptional<z.ZodMiniString<string>>;
                options: z.ZodMiniArray<z.ZodMiniObject<{
                    label: z.ZodMiniString<string>;
                    value: z.ZodMiniUnknown;
                }, z.z.core.$strip>>;
            }, z.z.core.$strip>;
            displayName: z.ZodMiniString<string>;
            description: z.ZodMiniOptional<z.ZodMiniString<string>>;
        }, z.z.core.$strip>]>>>;
        authUrl: z.ZodMiniString<string>;
        tokenUrl: z.ZodMiniString<string>;
        scope: z.ZodMiniArray<z.ZodMiniString<string>>;
        prompt: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"none">, z.ZodMiniLiteral<"consent">, z.ZodMiniLiteral<"login">, z.ZodMiniLiteral<"omit">]>>;
        pkce: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        pkceMethod: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniLiteral<"plain">, z.ZodMiniLiteral<"S256">]>>;
        authorizationMethod: z.ZodMiniOptional<z.ZodMiniEnum<typeof OAuth2AuthorizationMethod>>;
        grantType: z.ZodMiniOptional<z.ZodMiniUnion<readonly [z.ZodMiniEnum<typeof OAuth2GrantType>, z.ZodMiniLiteral<"both_client_credentials_and_authorization_code">]>>;
        extra: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>, z.ZodMiniObject<{
        type: z.ZodMiniLiteral<PropertyType.SECRET_TEXT>;
        required: z.ZodMiniBoolean<boolean>;
        defaultValue: z.ZodMiniOptional<z.ZodMiniAny>;
        displayName: z.ZodMiniString<string>;
        description: z.ZodMiniOptional<z.ZodMiniString<string>>;
    }, z.z.core.$strip>]>>]>>;
    version: z.ZodMiniString<string>;
    categories: z.ZodMiniOptional<z.ZodMiniArray<z.ZodMiniEnum<typeof PieceCategory>>>;
    minimumSupportedRelease: z.ZodMiniOptional<z.ZodMiniString<string>>;
    maximumSupportedRelease: z.ZodMiniOptional<z.ZodMiniString<string>>;
    i18n: z.ZodMiniOptional<z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniRecord<z.ZodMiniString<string>, z.ZodMiniString<string>>>>;
}, z.z.core.$strip>;
type PieceMetadataModelSummary = PieceMetadataSummary & PiecePackageMetadata;
declare const PiecePackageInformation: z.ZodMiniObject<{
    name: z.ZodMiniString<string>;
    version: z.ZodMiniString<string>;
}, z.z.core.$strip>;
type PiecePackageInformation = z.infer<typeof PiecePackageInformation>;

type ActionRunner<PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined = PieceAuthProperty, ActionProps extends InputPropertyMap = InputPropertyMap> = (ctx: ActionContext<PieceAuth, ActionProps>) => Promise<unknown | void>;
declare const ErrorHandlingOptionsParam: z.ZodMiniObject<{
    retryOnFailure: z.ZodMiniObject<{
        defaultValue: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        hide: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
    }, z.z.core.$strip>;
    continueOnFailure: z.ZodMiniObject<{
        defaultValue: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
        hide: z.ZodMiniOptional<z.ZodMiniBoolean<boolean>>;
    }, z.z.core.$strip>;
}, z.z.core.$strip>;
type ErrorHandlingOptionsParam = z.infer<typeof ErrorHandlingOptionsParam>;
type CreateActionParams<PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined, ActionProps extends InputPropertyMap> = {

    name: string;

    auth?: PieceAuth;
    displayName: string;
    description: string;
    props: ActionProps;
    run: ActionRunner<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, ActionProps>;
    test?: ActionRunner<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, ActionProps>;
    requireAuth?: boolean;
    errorHandlingOptions?: ErrorHandlingOptionsParam;
    outputSchema?: OutputSchema;
    audience?: Audience;
    aiMetadata?: AiMetadata;
};
declare class IAction<PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined = any, ActionProps extends InputPropertyMap = InputPropertyMap> implements ActionBase {
    readonly name: string;
    readonly displayName: string;
    readonly description: string;
    readonly props: ActionProps;
    readonly run: ActionRunner<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, ActionProps>;
    readonly test: ActionRunner<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, ActionProps>;
    readonly requireAuth: boolean;
    readonly errorHandlingOptions: ErrorHandlingOptionsParam;
    readonly outputSchema?: OutputSchema | undefined;
    readonly audience?: Audience | undefined;
    readonly aiMetadata?: AiMetadata | undefined;
    constructor(name: string, displayName: string, description: string, props: ActionProps, run: ActionRunner<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, ActionProps>, test: ActionRunner<ExtractPieceAuthPropertyTypeForMethods<PieceAuth>, ActionProps>, requireAuth: boolean, errorHandlingOptions: ErrorHandlingOptionsParam, outputSchema?: OutputSchema | undefined, audience?: Audience | undefined, aiMetadata?: AiMetadata | undefined);
}
type Action<PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined = any, ActionProps extends InputPropertyMap = any> = IAction<PieceAuth, ActionProps>;
declare const createAction: <PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined = PieceAuthProperty, ActionProps extends InputPropertyMap = any>(params: CreateActionParams<PieceAuth, ActionProps>) => IAction<PieceAuth, ActionProps>;

declare class Piece<PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined = PieceAuthProperty> implements Omit<PieceBase, 'version' | 'name'> {
    readonly displayName: string;
    readonly logoUrl: string;
    readonly authors: string[];
    readonly events: PieceEventProcessors | undefined;
    readonly categories: PieceCategory[];
    readonly auth?: PieceAuth | undefined;
    readonly minimumSupportedRelease: string;
    readonly maximumSupportedRelease?: string | undefined;
    readonly description: string;
    private readonly _actions;
    private readonly _triggers;
    getContextInfo: (() => {
        version: ContextVersion;
    }) | undefined;
    constructor(displayName: string, logoUrl: string, authors: string[], events: PieceEventProcessors | undefined, actions: Action[], triggers: Trigger[], categories: PieceCategory[], auth?: PieceAuth | undefined, minimumSupportedRelease?: string, maximumSupportedRelease?: string | undefined, description?: string);
    metadata(): BackwardCompatiblePieceMetadata;
    getAction(actionName: string): Action | undefined;
    getTrigger(triggerName: string): Trigger | undefined;
    actions(): Record<string, Action>;
    triggers(): Record<string, Trigger>;
}
/** @deprecated Use createConnector; this name stays for compatibility. */
declare const createPiece: <PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined>(params: CreatePieceParams<PieceAuth>) => Piece<PieceAuth>;
type CreatePieceParams<PieceAuth extends PieceAuthProperty | PieceAuthProperty[] | undefined = undefined> = {
    displayName: string;
    logoUrl: string;
    authors: string[];
    description?: string;
    auth: PieceAuth | undefined;
    events?: PieceEventProcessors;
    minimumSupportedRelease?: string;
    maximumSupportedRelease?: string;
    actions: Action[];
    triggers: Trigger[];
    categories?: PieceCategory[];
};
type PieceEventProcessors = {
    parseAndReply: (ctx: {
        payload: EventPayload;
        server: Omit<ServerContext, 'token' | 'apiUrl'>;
    }) => ParseEventResponse;
    verify: (ctx: {
        webhookSecret: string | Record<string, string>;
        payload: EventPayload;
        appWebhookUrl: string;
    }) => boolean;
};
type BackwardCompatiblePieceMetadata = Omit<PieceMetadata, 'name' | 'version' | 'authors' | 'i18n' | 'getContextInfo'> & {
    authors?: PieceMetadata['authors'];
    i18n?: PieceMetadata['i18n'];
};

declare const pieceTranslation: {
    translatePiece: <T extends PieceMetadataModelSummary | PieceMetadataModel>(params: TranslatePieceParams<T>) => T;

    initializeI18n: (pieceOutputPath: string) => Promise<I18nForPiece | undefined>;
    pathsToValuesToTranslate: string[];
};
type TranslatePieceParams<T extends PieceMetadataModelSummary | PieceMetadataModel> = {
    piece: T;
    locale?: LocalesEnum;
    mutate?: boolean;
};

declare function createMockActionContext<Props extends InputPropertyMap>(params: {
    propsValue: StaticPropsValue<Props>;
}): ActionContext<undefined, Props>;

/** Creates a connector from its display name, logo, authentication, actions and triggers. Export the result from the package entry. */
declare const createConnector: typeof createPiece;
/** Authentication a connection asks for: SecretText, BasicAuth, CustomAuth or OAuth2. validate() gets the values as entered; a step gets them as auth.props (CustomAuth). */
declare const ConnectorAuth: typeof PieceAuth;

export { AIProviderModel, AIProviderName, AIProviderWithoutSensitiveData, ActionBase, AgentFlowTool, AgentKnowledgeBaseTool, AgentMcpTool, AgentOutputField, AgentOutputFieldType, AgentPieceProps, AgentStepBlock, AgentTaskStatus, AgentTool, AgentToolType, AiMetadata, ApFile, AppConnectionType, ArrayProperty, ArraySubProps, Audience, AzureProviderConfig, BaseAIProviderAuthConfig, BasePropertySchema, BasicAuthProperty, BasicAuthPropertyValue, BedrockProviderAuthConfig, BedrockProviderConfig, ChatFormResponse, CheckboxProperty, CloudflareGatewayProviderConfig, ConnectorAuth, ContentBlockType, ContextVersion, CreateRecordsRequest, CreateTableWebhookRequest, CustomAuthProperty, CustomProperty, DEDUPE_KEY_PROPERTY, DEFAULT_CONNECTION_DISPLAY_NAME, DateTimeProperty, DropdownOption, DropdownProperty, DropdownState, DynamicProp, DynamicProperties, DynamicPropsValue, ErrorHandlingOptionsParam, ExecutionToolStatus, ExecutionType, ExportTableResponse, FAIL_PARENT_ON_FAILURE_HEADER, Field, FieldType, FileProperty, FileResponseInterface, Filter, FilterOperator, FlowStatus, FlowTriggerType, GetProviderConfigResponse, HumanInputFormResult, HumanInputFormResultTypes, IAction, ITrigger, InputProperty, InputPropertyMap, JsonProperty, KnowledgeBaseSourceType, LATEST_CONTEXT_VERSION, ListRecordsRequest, ListTablesRequest, LongTextProperty, MINIMUM_SUPPORTED_RELEASE_AFTER_LATEST_CONTEXT_VERSION, MarkdownContentBlock, MarkdownVariant, McpProperty, McpPropertyType, McpProtocol, McpTrigger, MultiSelectDropdownProperty, NumberProperty, OAuth2AuthorizationMethod, OAuth2GrantType, OAuth2Property, OAuth2PropertyValue, OAuth2Props, OIDCProperty, ObjectProperty, OpenAICompatibleProviderConfig, PARENT_RUN_ID_HEADER, Piece, PieceAuth, PieceAuthProperty, PieceBase, PieceCategory, PieceMetadata, PieceMetadataModel, PieceMetadataModelSummary, PieceMetadataSummary, PiecePackageInformation, PieceProperty, PiecePropertyMap, PopulatedRecord, Project, Property, PropertyType, RAW_PAYLOAD_HEADER, SecretTextProperty, SeekPage, ShortTextProperty, StaticDropdownEmptyOption, StaticDropdownProperty, StaticMultiSelectDropdownProperty, StopResponse, StoreScope, TASK_COMPLETION_TOOL_NAME, Table, TableWebhookEventType, ToolCallContentBlock, ToolCallStatus, ToolCallType, TriggerBase, TriggerStrategy, USE_DRAFT_QUERY_PARAM_NAME, UpdateRecordRequest, WebhookHandshakeStrategy, WebhookRenewConfiguration, WebhookRenewStrategy, apId, assertNotNullOrUndefined, backwardCompatabilityContextUtils, buildAuthHeaders, camelCase, chunk, createAction, createConnector, createKeyForFormInput, createMockActionContext, createPiece, createTrigger, getAuthPropertyForValue, getEffectiveProviderAndModel, isEmpty, isNil, isNotUndefined, isString, kebabCase, mcpToolNameUtils, normalizeToolOutputToExecuteResponse, pickBy, piecePropertiesUtils, pieceTranslation, splitCloudflareGatewayModelId, spreadIfDefined, startCase, tryCatch, unique };
export type { Action, ActionContext, ActionRunner, AgentContext, AgentProviderModel, AgentResult, AppConnectionValueForAuthProperty, BaseContext, BasicAuthConnectionValue, ConnectionsManager, ConstructToolParams, CreateWaitpointHook, CreateWaitpointParams, CreateWaitpointResult, CustomAuthConnectionValue, CustomAuthProps, CustomAuthRefresh, CustomPropertyCodeFunctionParams, ExecutePropsResult, ExecuteToolResponse, ExtractPieceAuthPropertyTypeForMethods, FieldFormat, FilesService, FlowsContext, I18nForPiece, ListFlowsContextParams, OIDCAuthProps, OnStartContext, OutputContext, OutputSchema, OutputSchemaField, PauseHook, PauseHookParams, PiecePropValueSchema, PopulatedFlow, PopulatedFlowSummary, PropertyContext, RespondHook, RespondHookParams, RunContext, ServerContext, StaticPropsValue, StepContext, StopHook, StopHookParams, Store, TagsManager, TestOrRunHookContext, ToolCallBase, Trigger, TriggerHookContext, WaitForWaitpointHook, WebhookResponse };

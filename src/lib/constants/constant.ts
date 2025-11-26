export class CommonValue {
  // public static readonly TOKEN = 'msa-token';
  public static readonly ReferenceType = ['object', 'function', 'date', 'regexp', 'map', 'set', 'weakmap', 'weakset', 'promise', 'error', 'proxy'];
  public static readonly ValueType = ['undefined', 'boolean', 'number', 'string', 'symbol', 'bigint'];
  public static readonly ReferenceTypeEnum = {
    OBJECT: 'object',
    FUNCTION: 'function',
    ARRAY: 'array',
    DATE: 'date',
    REGEXP: 'regexp',
    MAP: 'map',
    SET: 'set',
    WEAKMAP: 'weakmap',
    WEAKSET: 'weakset',
    PROMISE: 'promise',
    ERROR: 'error',
    PROXY: 'proxy'
  };
  public static readonly INVALID_DATA = "Dữ liệu không hợp lệ";
  public static readonly NULL_VALUES = [null, undefined, ''];
  public static readonly REGEX_REMOVE_HTML = /<[^>]+>/g;
  public static readonly NotifiContentType = {
    DEFAULT: 0,
    HTML: 1
  };
  public static readonly MODALITY_TYPES = {
    DX: 1,
    CT: 2,
    MR: 3,
    US: 4,
    MG: 5,
    XA: 6,
    PX: 7,
    PT: 8,
    BM: 9,
    ES: 10,
    ENT: 11,
    BFF: 12,
    ECG: 13,
    RESP: 14,
    EEG: 15,
    EMG: 16,
    EPS: 17,
    OP: 18,
    OPT: 19,
    IOL: 20,
    OPM: 21,
    OPV: 22,
    OAM: 23,
    OT: 100,
  };
  public static readonly MODALITY_TYPES_LABEL = [
    { main: "DX", value: CommonValue.MODALITY_TYPES.DX },
    { main: "CT", value: CommonValue.MODALITY_TYPES.CT },
    { main: "MR", value: CommonValue.MODALITY_TYPES.MR },
    { main: "US", value: CommonValue.MODALITY_TYPES.US },
    { main: "MG", value: CommonValue.MODALITY_TYPES.MG },
    { main: "XA", value: CommonValue.MODALITY_TYPES.XA },
    { main: "PX", value: CommonValue.MODALITY_TYPES.PX },
    { main: "PT", value: CommonValue.MODALITY_TYPES.PT },
    { main: "BM", value: CommonValue.MODALITY_TYPES.BM },
    { main: "ES", value: CommonValue.MODALITY_TYPES.ES },
    { main: "ENT", value: CommonValue.MODALITY_TYPES.ENT },
    { main: "BFF", value: CommonValue.MODALITY_TYPES.BFF },
    { main: "ECG", value: CommonValue.MODALITY_TYPES.ECG },
    { main: "RESP", value: CommonValue.MODALITY_TYPES.RESP },
    { main: "EEG", value: CommonValue.MODALITY_TYPES.EEG },
    { main: "EMG", value: CommonValue.MODALITY_TYPES.EMG },
    { main: "EPS", value: CommonValue.MODALITY_TYPES.EPS },
    { main: "OP", value: CommonValue.MODALITY_TYPES.OP },
    { main: "OPT", value: CommonValue.MODALITY_TYPES.OPT },
    { main: "IOL", value: CommonValue.MODALITY_TYPES.IOL },
    { main: "OPM", value: CommonValue.MODALITY_TYPES.OPM },
    { main: "OPV", value: CommonValue.MODALITY_TYPES.OPV },
    { main: "OAM", value: CommonValue.MODALITY_TYPES.OAM },
    { main: "OT", value: CommonValue.MODALITY_TYPES.OT },
  ];
};
export class ErrMess {
  public static readonly INVALID_ONLY_WHITE_SPACE = "Không được chỉ chứa khoảng trắng";
  public static readonly INVALID_REQUIRED = "Đây là trường bắt buộc!";
  public static readonly INVALID_DATA = "Dữ liệu không hợp lệ";
  public static readonly INVALID_TIME_LINE = "Thời gian bắt đầu phải nhỏ hơn thời gian kết thúc";
}
export class Regex {
  public static readonly EMAIL_CHAR = /^[^\s@][^\s@]+@[^\s@]+\.[^\s@]+[^0-9\s]$/;
  public static readonly HTML_CHAR = /<[^>]+>/g;
  public static readonly TRIM_WHITESPACE = /^\S(.*\S)?$/;
  public static readonly NO_WHITESPACE = /^\S+$/;
}
export class StorageKeys {
  public static readonly USER = 'user-key';
  public static readonly TOKEN = 'token-key';
}
export class RouteDataKeys {
  public static readonly ROLE = 'role';
}

export class PermissionDataKey {
  public static readonly ROLES = 'roles';
}

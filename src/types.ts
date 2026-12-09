export type EndpointId = 'id-card' | 'passport';

export interface Endpoint {
    id: EndpointId;
    name: string;
    path: string;
    desc: string;
    steps: string[];
}

/** One recognised line of text and its box on the image: [x1, y1, x2, y2] in image pixels. */
export interface Line {
    text: string;
    box: [number, number, number, number];
}

export interface OcrResponse {
    lines: Line[];
    [field: string]: unknown;
}

export interface HistoryItem {
    id: string;
    endpoint: EndpointId;
    file: string;
    ok: boolean;
    lines: number;
    seconds: number;
    at: number;
    error?: string;
}

export interface FaceCompareData {
    match: boolean;
    score: number;
    threshold: number;
    id_faces: number;
    selfie_faces: number;
    needs_review: boolean;
}

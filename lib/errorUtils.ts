export const serializeError = (error: any): any => {
    if (error instanceof Error) {
        const result: Record<string, any> = {
            name: error.name,
            message: error.message,
            stack: error.stack,
        };
        const errAny = error as any;
        if (errAny.status !== undefined) {
            result.httpStatus = errAny.status;
        }
        if (errAny.response) {
            result.httpStatus = result.httpStatus ?? errAny.response.status;
            if (errAny.response.body !== undefined) {
                result.responseBody = errAny.response.body;
            } else if (errAny.response.text) {
                result.responseText = errAny.response.text;
            }
        }
        for (const key of Object.keys(error)) {
            if (key === "response" || key === "req" || key === "xhr") {
                continue;
            }
            const val = errAny[key];
            if (typeof val !== "function") {
                result[key] = val instanceof Error ? serializeError(val) : val;
            }
        }
        return result;
    }
    if (typeof error === 'object') {
        try {
            return JSON.parse(JSON.stringify(error));
        } catch (e) {
            return String(error);
        }
    }
    return String(error);
};

export const getSystemContext = () => {
    return {
        url: window.location.href,
        userAgent: navigator.userAgent,
        timestamp: new Date().toISOString(),
        screen: {
            width: window.screen.width,
            height: window.screen.height,
        },
    };
};

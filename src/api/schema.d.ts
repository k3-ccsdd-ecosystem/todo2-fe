/**
 * openapi-typescript で生成した。直接編集せず、npm run generate:api で作り直す
 * 生成元: k3-ccsdd-ecosystem/todo2-be 5e6ef1f08f25cd5c966f6d71c70baf2d415d2fb0 docs/04-api/openapi.yaml
 */

export interface paths {
    "/todos": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** タスク一覧の取得 */
        get: operations["listTodos"];
        put?: never;
        /** タスクの作成 */
        post: operations["createTodo"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/todos/{todoId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** タスクの削除 */
        delete: operations["deleteTodo"];
        options?: never;
        head?: never;
        /** タスクの完了状態の更新 */
        patch: operations["updateTodo"];
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        Todo: {
            /** @description タスクの識別子 */
            todoId: number;
            /** @description タスクの名前 */
            todoTitle: string;
            /** @description タスクが完了か未完了か */
            todoCompleted: boolean;
        };
        TodoCreate: {
            /** @description 追加するタスクのタスク名 */
            todoTitle: string;
        };
        TodoUpdate: {
            /** @description タスクが完了か未完了か */
            todoCompleted: boolean;
        };
        Error: {
            /** @description エラーの種別を表す識別子 */
            code: string;
            /** @description 人が読めるエラーの説明 */
            message: string;
        };
    };
    responses: {
        /** @description 入力検証の違反 */
        BadRequest: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description 対象が無い */
        NotFound: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description 想定外のエラー */
        UnexpectedError: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
    };
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    listTodos: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 登録済みのタスクの一覧 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Todo"][];
                };
            };
            500: components["responses"]["UnexpectedError"];
        };
    };
    createTodo: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TodoCreate"];
            };
        };
        responses: {
            /** @description 作成したタスク */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Todo"];
                };
            };
            400: components["responses"]["BadRequest"];
            500: components["responses"]["UnexpectedError"];
        };
    };
    deleteTodo: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 削除するタスクの識別子 */
                todoId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 削除が完了した（応答本文なし） */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            404: components["responses"]["NotFound"];
            500: components["responses"]["UnexpectedError"];
        };
    };
    updateTodo: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description 更新するタスクの識別子 */
                todoId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TodoUpdate"];
            };
        };
        responses: {
            /** @description 更新したタスク */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Todo"];
                };
            };
            404: components["responses"]["NotFound"];
            500: components["responses"]["UnexpectedError"];
        };
    };
}

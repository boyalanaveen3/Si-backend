interface IBlog {
    title: string;
    slug: string;
    summary?: string;
    content: string;
    author?: string;
    category: string;
    image: string;
    published: boolean;
    bid: string;
}
declare const _default: import("mongoose").Model<IBlog, {}, {}, {}, import("mongoose").Document<unknown, {}, IBlog> & IBlog & {
    _id: import("mongoose").Types.ObjectId;
}, any>;
export default _default;
//# sourceMappingURL=Blog.model.d.ts.map
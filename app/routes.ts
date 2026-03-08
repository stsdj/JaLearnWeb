import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("studyCatalog", "routes/studyCatalog.tsx"),
    route("shadcnTest", "routes/shadcnTest.tsx"),
    route("auth", "routes/auth.tsx"),
    route("search", "routes/search.tsx"),
    route("lexicon", "routes/lexicon.tsx"),
    route("listenRead", "routes/listenRead.tsx"), // Japanese Listen/Read Page
    route("note", "routes/notes.tsx"),
    route("shadow", "routes/shadow.tsx"),
    route("translate", "routes/translate.tsx"),
    route("jaChat", "routes/JaChat.tsx"),
    route("grammarPolish", "routes/grammarPolish.tsx"),
    route("rolePlay", "routes/rolePlay.tsx"),
] satisfies RouteConfig;

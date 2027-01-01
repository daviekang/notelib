import type { Router } from "vue-router";
import NI404 from "./404.vue";

export const addRouteInstall = (router: Router) => {
    router.addRoute({
        path: "/:pathMatch(.*)*",
        component: NI404,
        meta: {
            hidden: true
        }
    })
}



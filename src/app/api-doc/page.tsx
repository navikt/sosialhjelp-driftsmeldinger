import ReactSwagger from "./react-swagger";
import {getApiDocs} from "@/lib/api/openapi";

export default async function IndexPage() {
    const spec = await getApiDocs();
    return (
        <section className="container">
            <ReactSwagger spec={spec} />
        </section>
    );
}

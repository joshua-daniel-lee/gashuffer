import Head from "next/head";
import dynamic from "next/dynamic";

const AppWithoutSSR = dynamic(() => import("@/App"), { ssr: false });

export default function Home() {
    return (
        <>
            <Head>
                <title>Gas Huffer - Haunted House Adventure</title>
                <meta name="description" content="Explore haunted houses in this spooky 2D adventure game. Collect Broken Heart Pieces while avoiding monsters in Gas Huffer!" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.png" />
            </Head>
            <main id="app">
                <AppWithoutSSR />
            </main>
        </>
    );
}

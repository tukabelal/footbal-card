import Head from "next/head";
import PlayerCard from "@/components/PlayerCard";
import { players } from "@/data/players";
import { asset } from "@/lib/asset";
import styles from "@/styles/page.module.css";

export default function Home() {
  return (
    <>
      <Head>
        <title>Football player cards</title>
        <meta
          name="description"
          content="One player card component, rendered twice from data: two players, two colour themes."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href={asset("/favicon.ico")} />
      </Head>
      <main className={styles.page}>
        {players.map((player) => (
          <PlayerCard key={player.id} player={player} />
        ))}
      </main>
    </>
  );
}

import { Avatar } from "@mui/material";

interface PlayerHeroProps
{
    hero: string;
    count: number;
}

export const PlayerHero = ({hero, count}:PlayerHeroProps) => 
{
    if (hero == null) return;
    return <Avatar variant="rounded" src={`/heroes/${hero}.webp`} sx={{margin: count === 1 ? "0 auto" : 0}}/>
}
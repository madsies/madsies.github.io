import { Box, Button, Card, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Divider, Typography, TextField, InputAdornment } from "@mui/material";
import { useData } from "../shared/DataContext";
import { yellow, blue } from "@mui/material/colors";
import { useCallback, useEffect, useState } from "react";
import { RankIcon } from "./components/RankIcon";
import { PlayerRole } from "./components/PlayerRole";
import { PlayerCard } from "./components/PlayerCard";

interface Team {
    captain: string;
    captainRank: string;
    budget: number;
    players: DraftPlayer[];
}

interface DraftPlayer {
    name: string;
    rank: string;
    pictureUrl: string;
    team: string;
    heroes: string[];
    cost: number;
    mainRole: string;
    secondaryRole: string;
    funFact: string;
}

const teamCols = ["#ff444477", "#44ff4477", "#4444ff77", "#aa44aa77", "#44aaaa77", "#aaaa4477"]
const rankTiers = ["bronze", "silver", "gold", "platinum", "emerald", "diamond", "master", "grandmaster", "champion"];
const TEAM_SIZE = 5;
const MAX_BUY_HOTKEYS = 6;

const getRankScore = (rank: string) => {
    const normalizedRank = rank.toLowerCase();
    const tier = rankTiers.findIndex(rankTier => normalizedRank.startsWith(rankTier));
    if (tier === -1) return -1;

    const division = Number(normalizedRank.match(/\d+/)?.[0]);
    return tier * 6 + (division ? 6 - division : 0);
};

export const Draft = () => {
    const { captains, players } = useData();
    const [teams, setTeams] = useState<Team[]>([]);
    const [draftPlayers, setDraftPlayers] = useState<DraftPlayer[]>([]);
    const [activeAuction, setActiveAuction] = useState<boolean>(false);
    const [auctionPlayer, setAuctionPlayer] = useState<DraftPlayer>();
    const [auctionRound, setAuctionRound] = useState(1);
    const [currentPickIndex, setCurrentPickIndex] = useState(0);
    
    const [bidAmount, setBidAmount] = useState<number>(0);
    const [copyStatus, setCopyStatus] = useState<"copied" | "error" | null>(null);
    const [pendingPurchase, setPendingPurchase] = useState<{
        captainName: string;
        player: DraftPlayer;
        cost: number;
    } | null>(null);

    useEffect(() => {
        if (!captains.length) return;

        const initialTeams: Team[] = captains.map((captain) => ({
            captain: captain.name,
            captainRank: captain.rank,
            budget: captain.budget,
            players: []
        }));

        setTeams(initialTeams);
    }, [captains]);

    useEffect(() => {
        if (!players.length) return;
        const initialPlayers: DraftPlayer[] = players.map((player) => ({
            name: player.name,
            rank: player.rank,
            cost: 0,
            pictureUrl: player.pictureUrl,
            team: player.team,
            heroes: player.heroes,
            mainRole: player.mainRole,
            secondaryRole: player.secondaryRoles, 
            funFact: player.funFact
        })).sort((a, b) => getRankScore(b.rank) - getRankScore(a.rank));

        setDraftPlayers(initialPlayers);
    }, [players]);

    const draftPlayer = (player: DraftPlayer) => {
        setActiveAuction(true);
        setAuctionPlayer(player);
        setDraftPlayers(prev => prev.filter(p => p.name !== player.name));
        setBidAmount(10);
    };

    const handleBuyPlayer = useCallback((captainName: string) => {
        const team = teams.find(candidate => candidate.captain === captainName);
        if (
            !activeAuction ||
            pendingPurchase ||
            !auctionPlayer ||
            !team ||
            team.players.length >= TEAM_SIZE ||
            team.budget < bidAmount * 1000
        ) return;

        const actualCost = bidAmount * 1000;
        setPendingPurchase({ captainName, player: auctionPlayer, cost: actualCost });
    }, [activeAuction, auctionPlayer, bidAmount, pendingPurchase, teams]);

    const confirmPurchase = () => {
        if (!pendingPurchase) return;

        const { captainName, player, cost } = pendingPurchase;
        const team = teams.find(candidate => candidate.captain === captainName);
        if (!team || team.players.length >= TEAM_SIZE || team.budget < cost) {
            setPendingPurchase(null);
            return;
        }

        const updatedTeams = teams.map(team => {
            if (team.captain === captainName) {
                return {
                    ...team,
                    budget: team.budget - cost,
                    players: [...team.players, { ...player, cost }]
                };
            }
            return team;
        });

        let next = (currentPickIndex + 1) % updatedTeams.length;
        while (
            updatedTeams[next].players.length >= TEAM_SIZE &&
            next !== currentPickIndex
        ) {
            next = (next + 1) % updatedTeams.length;
        }

        setTeams(updatedTeams);
        setCurrentPickIndex(next);
        setAuctionRound(prev => prev + 1);
        setBidAmount(0);
        setAuctionPlayer(undefined);
        setActiveAuction(false);
        setPendingPurchase(null);
    };

    useEffect(() => {
        if (!activeAuction || pendingPurchase) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
            if (event.target instanceof HTMLElement &&
                (event.target.isContentEditable || event.target.closest("input, textarea, select"))) return;
            if (!/^[1-6]$/.test(event.key)) return;

            const team = teams[Number(event.key) - 1];
            if (
                !team ||
                team.players.length >= TEAM_SIZE ||
                team.budget < bidAmount * 1000
            ) return;

            event.preventDefault();
            handleBuyPlayer(team.captain);
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [activeAuction, bidAmount, handleBuyPlayer, pendingPurchase, teams]);

    const isDraftComplete = teams.length > 0 && teams.every(team => team.players.length >= TEAM_SIZE);

    const currentCaptainPicking =
    currentPickIndex >= 0 && teams[currentPickIndex]
        ? teams[currentPickIndex].captain
        : "Draft Complete";

    const copyDraftToClipboard = async () => {
        const draftText = teams.map(team => [
            `**${team.captain} - £${team.budget.toLocaleString()} Spare**`,
            ...team.players.map(player =>
                `${player.name} - **£${player.cost.toLocaleString()}** - ${player.mainRole}${player.secondaryRole != "None" ? " + "+player.secondaryRole : ""} - ${player.rank}`
            )
        ].join("\n")).join("\n\n");

        try {
            await navigator.clipboard.writeText(draftText);
            setCopyStatus("copied");
        } catch (error) {
            console.error("Failed to copy draft to clipboard", error);
            setCopyStatus("error");
        }
    };

    return (
        <>
        <Box sx={{ display: "flex", flexDirection: "column", height: "100%", minHeight: 0 }}>
            {/* Top Bar with Round and Current Pick */}
            <Box sx={{ display: "flex", flexShrink: 0, width: "100%", alignItems: "center", gap: 3, p: 2, mb: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Typography variant="h4" fontWeight="bold">Draft</Typography>
                <Typography variant="h6" color="text.secondary">Round {auctionRound}</Typography>
                {teams.length > 0 && (
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2, ml: "auto" }}>
                        <Typography variant="h6" color={blue[600]} sx={{ fontWeight: "bold" }}>
                            {isDraftComplete ? "Draft Complete" : `Now Picking: ${currentCaptainPicking}`}
                        </Typography>
                        {isDraftComplete && (
                            <>
                                <Button variant="contained" color="secondary" onClick={copyDraftToClipboard}>
                                    {copyStatus === "copied" ? "Copied!" : "Copy Draft"}
                                </Button>
                                {copyStatus === "error" && (
                                    <Typography color="error" role="alert">
                                        Clipboard copy failed.
                                    </Typography>
                                )}
                            </>
                        )}
                    </Box>
                )}
            </Box>

            <Box sx={{ display: "flex", flex: 1, minHeight: 0, width: "100%", mr: "auto" }}>
                {/* Left Side, Captains and Teams */}
                <Box sx={{ display: "flex", flexDirection: "column",  justifyContent: "space-around", height: "100%", minHeight: 0 }}>
                    {teams.map((team, i) => (
                        <Card 
                            key={i} 
                            sx={{ 
                                width: "350px", 
                                p: 2.5,
                                border: !isDraftComplete && i === currentPickIndex ? `2px solid ${blue[900]}` : "none",
                                boxShadow: !isDraftComplete && i === currentPickIndex ? 6 : 1,
                                background:teamCols[i]
                            }}
                        >
                            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <Box>
                                    <Typography fontWeight="bold" variant="h6" color={!isDraftComplete && i === currentPickIndex ? "whitesmoke" : "text.primary"}>
                                        {team.captain}
                                        {!isDraftComplete && i === currentPickIndex && " (Picking)"}
                                    </Typography>
                                </Box>
                                <Typography fontWeight="bolder" color={yellow[600]} textAlign={"center"} sx={{ justifyContent: "center" }}>
                                    £{team.budget.toLocaleString()}
                                </Typography>
                            </Box>
                                <Typography variant="subtitle2" color="text.secondary" lineHeight={1} padding={0} fontWeight={"bold"}>Players ({team.players.length}/{TEAM_SIZE})</Typography>
                            {team.players.map((player) => (
                                <Typography variant="subtitle2" color="text.secondary" lineHeight={1} padding={0}>
                                    {player.name} <span style={{color:yellow[600], fontWeight:700}}>£{player.cost}</span>
                                </Typography>
                            ))}
                            
                        </Card>
                    ))}
                </Box>

                {/* Center, Draft */}
                <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", width: "100%" }}>
                    {auctionPlayer && (
                        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                            <PlayerCard
                                name={auctionPlayer?.name}
                                pictureUrl={auctionPlayer.pictureUrl}
                                team={auctionPlayer.team}
                                role={auctionPlayer?.mainRole}
                                secondary={auctionPlayer?.secondaryRole}
                                heroes={auctionPlayer.heroes}
                                rank={auctionPlayer?.rank}
                                fact={auctionPlayer.funFact}
                                large
                            />

                            <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
                                {/* Bidding Bar */}
                                <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: "10vh" }}>
                                    <Typography variant="h5" fontWeight="bold">Current Bid:</Typography>
                                    <TextField
                                        type="number"
                                        size="small"
                                        variant="outlined"
                                        value={bidAmount === 0 ? '' : bidAmount}
                                        onChange={(e) => setBidAmount(Number(e.target.value))}
                                        InputProps={{
                                            startAdornment: <InputAdornment position="start">£</InputAdornment>,
                                            endAdornment: <InputAdornment position="end">k</InputAdornment>,
                                        }}
                                        sx={{ width:"200px", color:"gold",
                                            "& .MuiInputBase-input": {
                                                color: yellow[700],
                                                fontSize:"1.5rem",
                                                fontWeight:600,
                                            },
                                            "& .MuiInputAdornment-root": {
                                                color: yellow[700],
                                                fontSize:"1.5rem",
                                                fontWeight:600
                                            },
                                            "& .MuiInputAdornment-root p": {
                                                color: yellow[700],
                                                fontSize:"1.5rem",
                                                fontWeight:600
                                            },
                                              }}
                                    />
                                </Box>


                                {/* Captain Buttons */}
                                <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
                                    {teams.map((team, i) => (
                                        <Button
                                            key={i}
                                            disabled={!activeAuction || pendingPurchase !== null || team.players.length >= TEAM_SIZE || team.budget < (bidAmount * 1000)}
                                            variant="contained"
                                            color="secondary"
                                            onClick={() => handleBuyPlayer(team.captain)}
                                        >
                                            Buy {activeAuction && i < MAX_BUY_HOTKEYS ? `[${i + 1}] ` : ""}({team.captain})
                                        </Button>
                                    ))}
                                </Box>
                            </Box>
                        </Box>
                    )}
                </Box>

                {/* Right Side, Player List */}
                <Card sx={{ p: 2, width: "600px", height: "100%", minHeight: 0, overflowY: "auto", background:"#99999944" }}>
                    <Typography fontWeight={"bold"} mb={2}>Available Players</Typography>
                    {draftPlayers.map((player) => (
                        <Box key={player.name}>
                            <Box sx={{ display: "flex", height: "35px", justifyContent: "space-between", alignItems: "center", p: 1 }}>
                                <Typography textAlign={"center"} sx={{ mr: "auto" }}>{player.name}</Typography>
                                <Box sx={{ display: "flex", mt: "30px", gap: .75 }}>
                                    <RankIcon rank={player.rank} small={true}></RankIcon>
                                    <PlayerRole role={player.mainRole} small={true} secondary={player.secondaryRole} />
                                </Box>
                                <Button 
                                    variant="contained" 
                                    onClick={() => draftPlayer(player)} 
                                    sx={{ my: 2, ml: 2 }}
                                    disabled={activeAuction}
                                >
                                    Draft
                                </Button>
                            </Box>
                            <Divider />
                        </Box>
                    ))}
                </Card>
            </Box>
        </Box>
        <Dialog
            open={pendingPurchase !== null}
            onClose={() => setPendingPurchase(null)}
            aria-labelledby="purchase-confirmation-title"
            PaperProps={{
                sx: {
                    width: 420,
                    maxWidth: "calc(100% - 32px)",
                    overflow: "hidden",
                    borderRadius: 2,
                    background: "linear-gradient(135deg, rgba(20,54,94,0.94), rgba(33,143,254,0.88) 58%, rgba(249,158,26,0.88))",
                    backdropFilter: "blur(7px)", boxShadow: "0 18px 56px rgba(0,0,0,0.4)",
                }
            }}
        >
            <DialogTitle
                id="purchase-confirmation-title"
                sx={{
                    color: "white",
                    fontWeight: 800,

                }}
            >
                Confirm Bid
            </DialogTitle>
            <DialogContent sx={{ pt: 3 }}>
                <DialogContentText sx={{ color: "rgba(255,255,255,0.9)", fontSize:"1.2rem", fontWeight: 600 }}>
                    {pendingPurchase && (<><b>{pendingPurchase.captainName}</b> is buying</>)}
                </DialogContentText>
                {pendingPurchase && (
                    <Box
                        sx={{
                            mt: 1.5, p: 2,
                            borderRadius: 2,
                            backgroundColor: "rgba(255,255,255,0.16)",
                        }}
                    >
                        <Typography variant="h5" fontWeight={800} color="white">
                            {pendingPurchase.player.name}
                        </Typography>
                        <Typography variant="h4" fontWeight={900} sx={{ color: "#ffe082" }}>
                            £{pendingPurchase.cost.toLocaleString()}
                        </Typography>
                    </Box>
                )}
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 2.5, pt: 0 }}>
                <Button
                    onClick={() => setPendingPurchase(null)}
                    variant="outlined"
                    sx={{ color: "white", borderColor: "rgba(255,255,255,0.7)" }}
                >
                    Cancel
                </Button>
                <Button onClick={confirmPurchase} variant="contained" color="secondary" autoFocus sx={{ fontWeight: 800 }}>
                    Confirm purchase
                </Button>
            </DialogActions>
        </Dialog>
        </>
    );
};
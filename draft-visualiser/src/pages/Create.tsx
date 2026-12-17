import { Autocomplete, Box, Button, Card, IconButton, Tab, Tabs, TextField } from "@mui/material"
import { DataGrid, type GridColDef } from '@mui/x-data-grid';
import { useData } from "../shared/DataContext";
import { Link } from "react-router-dom";
import { useRef, useState, type ChangeEvent } from "react";

type Captain = {
  id: string;
  name: string;
  budget: number;
  rank: string;
  team: string;
};

export type Player = {
  id: string;
  pictureUrl: string;
  name: string;
  team: string;
  heroes: string[];
  mainRole: string;
  secondaryRoles: string;
  funFact: string;
  rank: string;
};

const compressImage = (file: File) =>
    new Promise<string>((resolve, reject) => {
        const image = new Image();
        const objectUrl = URL.createObjectURL(file);

        image.onload = () => {
            const maxDimension = 256;
            const scale = Math.min(1, maxDimension / Math.max(image.width, image.height));
            const canvas = document.createElement("canvas");
            canvas.width = Math.round(image.width * scale);
            canvas.height = Math.round(image.height * scale);

            const context = canvas.getContext("2d");
            if (!context) {
                URL.revokeObjectURL(objectUrl);
                reject(new Error("Could not process this image."));
                return;
            }

            context.drawImage(image, 0, 0, canvas.width, canvas.height);
            URL.revokeObjectURL(objectUrl);
            resolve(canvas.toDataURL("image/jpeg", 0.75));
        };

        image.onerror = () => {
            URL.revokeObjectURL(objectUrl);
            reject(new Error("Could not read this image."));
        };

        image.src = objectUrl;
    });

const PlayerPictureUpload = ({ onUpload }: { onUpload: (file: File) => Promise<void> }) => {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleChange = async (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        try {
            await onUpload(file);
        } catch (error) {
            console.error("Failed to upload player picture", error);
            alert(error instanceof Error ? error.message : "Could not upload this image.");
        } finally {
            event.target.value = "";
        }
    };

    return (
        <>
            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={handleChange}
            />
            <Button size="small" onClick={() => inputRef.current?.click()}>
                Upload
            </Button>
        </>
    );
};

const Heroes = [
    "Dmon", "Dva", "Domina", "Doomfist","Hazard","Junker Queen","Mauga","Orisa","Ramattra","Reinhardt","Roadhog","Sigma","Winston","Wrecking Ball","Zarya",
    "Ashe", "Anran", "Bastion", "Cassidy", "Echo", "Emre", "Freja", "Genji", "Hanzo", "Hudson", "Junkrat", "Mei", "Pharah", "Reaper", "Sierra", "Sojourn", "Soldier 76", "Sombra", "Symmetra", "Torbjorn", "Tracer", "Vendetta", "Venture",  "Widowmaker", "Shion",
    "Ana", "Baptiste", "Brigitte", "Doctrine", "Illari", "Kiriko", "Lifeweaver", "Lucio", "Jetpack Cat", "Juno", "Mercy", "Mizuki", "Moira", "Wuyang", "Zenyatta"
]

const Roles = [
    "Damage", "Tank", "Support", "Flex"
]

const SecondaryRoles = [
    "None", "Both", "Damage", "Tank", "Support"
]

const Ranks = ["Bronze", "Silver", "Gold", "Platinum",
            "Emerald 5", "Emerald 4","Emerald 3","Emerald 2","Emerald 1", "Diamond 5", "Diamond 4", "Diamond 3", "Diamond 2", "Diamond 1", 
            "Master 5", "Master 4", "Master 3", "Master 2", "Master 1", "GrandMaster 5", "GrandMaster 4", "GrandMaster 3", "GrandMaster 2", "GrandMaster 1",
            "Champion 5", "Champion 4", "Champion 3", "Champion 2", "Champion 1"];

export const Create = () =>
{
    const {captains, setCaptains, players, setPlayers} = useData();
    const [activeTab, setActiveTab] = useState<"captains" | "players">("captains");

    const handleDeleteCaptain = (id: string) => {
        setCaptains((prev: any[]) => prev.filter((c: { id: string; }) => c.id !== id));
    };

    const handleDeletePlayer = (id: string) => {
        setPlayers((prev: any[]) => prev.filter((c: { id: string; }) => c.id !== id));
    };

    const captainColumns: GridColDef[] = [
    {
        field: "name",
        headerName: "Name",
        flex: 1,
        editable: true,
    },
    {
        field: "budget",
        headerName: "Budget",
        type: "number",
        flex: 1,
        editable: true,
    },
    {
        field: "rank",
        headerName: "Rank",
        type: "singleSelect",
        flex: 1,
        editable: true,
        valueOptions: Ranks
    },
    {
        field: "team",
        headerName: "Team",
        flex: 1,
        editable: true,
        type: "singleSelect",
        valueOptions: ["DoughNotts", "CocoNotts", "HazelNotts", "PeaNotts", "Dream Eaters", "No Team"]
    },
    {
        field: "actions",
        headerName: "",
        width:20,
        sortable: false,
        filterable: false,
        renderCell: (params, ) => {
            return (
            <IconButton
                onClick={() => handleDeleteCaptain(params.row.id)}>
                X
            </IconButton>
            );
        },
    }
    ];

    const playerColumns: GridColDef[] = 
    [
        {
            field: "name",
            headerName: "Name",
            flex: 2,
            editable: true,
        },
        {
            field: "pictureUrl",
            headerName: "Picture URL",
            type: "string",
            flex: 2,
            editable: true,
            renderCell: (params) =>
                typeof params.value === "string" && params.value.startsWith("data:image/")
                    ? "Uploaded image"
                    : params.value,
            renderEditCell: (params) => {
                const isUploadedPicture =
                    typeof params.value === "string" && params.value.startsWith("data:image/");

                return (
                    <TextField
                        variant="standard"
                        fullWidth
                        value={isUploadedPicture ? "" : params.value ?? ""}
                        placeholder={isUploadedPicture ? "Enter URL to replace uploaded image" : "Image URL"}
                        onChange={(event) => params.api.setEditCellValue({
                            id: params.id,
                            field: params.field,
                            value: event.target.value,
                        })}
                    />
                );
            }
        },
        {
            field: "team",
            headerName: "Team",
            flex: 2,
            editable: true,
            type: "singleSelect",
            valueOptions: ["DoughNotts", "CocoNotts", "BurgNotts",  "AstroNotts", "HazelNotts", "WalNotts", "PeaNotts", "No Team"]
        },
        {
            field: "heroes",
            headerName:"Heroes",
            flex:4,
            editable: true,
            renderEditCell: (params) => {
                const value = Array.isArray(params.value) ? params.value : [];

                return (
                    <Autocomplete
                    multiple
                    options={Heroes}
                    value={value}
                    onChange={(_, newValue) => {
                        params.api.setEditCellValue({
                        id: params.id,
                        field: params.field,
                        value: newValue,
                        });
                    }}
                    renderInput={(paramsInput) => (
                        <TextField {...paramsInput} variant="standard" />
                    )}
                    sx={{ width: "100%" }}
                    />
                );
                }
        },
        {
            field: "rank",
            headerName: "Rank",
            type: "singleSelect",
            flex: 2,
            editable: true,
            valueOptions: Ranks
        },
        {
            field:"mainRole",
            headerName:"Main Role",
            flex:1,
            editable:true,
            type:"singleSelect",
            valueOptions:Roles
        },
        {
            field:"secondaryRoles",
            headerName:"Secondary Role(s)",
            flex:2,
            editable:true,
            type:"singleSelect",
            valueOptions:SecondaryRoles
        },
        {
            field:"funFact",
            headerName:"Fun Fact",
            flex:3, 
            editable:true,
            type:"string",
        },
        {
        field: "actions",
        headerName: "",
        width:130,
        sortable: false,
        filterable: false,
        renderCell: (params) => {
            return (
                <Box sx={{ display: "flex", alignItems: "center" }}>
                    <PlayerPictureUpload onUpload={(file) => handlePictureUpload(params.row.id, file)} />
                    <IconButton
                        aria-label={`Delete ${params.row.name}`}
                        onClick={() => handleDeletePlayer(params.row.id)}>
                        X
                    </IconButton>
                </Box>
            );
        },
    }

    ]

    const handleProcessRowUpdate = (newRow: Captain) => {
    setCaptains((prev) =>
        prev.map((row) => (row.id === newRow.id ? newRow : row))
    );
    return newRow;
    };

    const handleProcessRowUpdatePlayer = (newRow: Player) => {
        setPlayers((prev) =>
            prev.map((row) => (row.id === newRow.id ? newRow : row))
        );
        return newRow;
    };

    const handlePictureUpload = async (playerId: string, file: File) => {
        if (!file.type.startsWith("image/")) {
            throw new Error("Choose an image file.");
        }

        const pictureUrl = await compressImage(file);
        setPlayers((prev) =>
            prev.map((player) => player.id === playerId ? { ...player, pictureUrl } : player)
        );
    };

    const handleExportJson = () => {
        const data = {
            captains,
            players,
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], {
            type: "application/json",
        });

        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "draft-data.json";
        a.click();

        URL.revokeObjectURL(url);
    };

    const handleImportJson = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();

        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target?.result as string);

                if (Array.isArray(data.captains)) {
                    setCaptains(data.captains);
                }

                if (Array.isArray(data.players)) {
                    setPlayers(data.players);
                }
            } catch {
                alert("Invalid JSON file.");
            }

            event.target.value = "";
        };

        reader.readAsText(file);
    };

    const fileInputRef = useRef<HTMLInputElement>(null);


    return (<>
        <Box sx={{display:"flex", m:2, mx:7, gap:2}}>
            <Button component={Link} to={"/list"} variant="contained" color="secondary">View Players</Button>
            <Button component={Link} to={"/draft"} variant="contained" color="secondary">Start Draft</Button>

            <Button
                variant="contained"
                color="primary"
                onClick={handleExportJson}
                sx={{ml:"auto"}}
            >
                Export JSON
            </Button>

            <Button
                variant="contained"
                color="primary"
                onClick={() => fileInputRef.current?.click()}
            >
                Import JSON
            </Button>

            <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                hidden
                onChange={handleImportJson}
            />
        </Box>
   
        <Box sx={{ maxWidth: "100%", mx: 5 }}>
            <Tabs
                value={activeTab}
                onChange={(_, value: "captains" | "players") => setActiveTab(value)}
                aria-label="Manage captains and players"
            >
                <Tab value="captains" label={`Captains (${captains.length})`} />
                <Tab value="players" label={`Players (${players.length})`} />
            </Tabs>

            {activeTab === "captains" && <Card sx={{ width: "100%", p: 2, background: "#90e57199" }}>
                <Button
                    onClick={() =>
                        setCaptains((prev: any) => [
                        ...prev,
                        {
                            id: crypto.randomUUID(),
                            name: "Captain Name",
                            budget: 1000000,
                            rank: "Bronze",
                            team: "DoughNotts",
                        },])}>
                    Add Captain
                </Button>
                <DataGrid
                        rows={captains}
                        columns={captainColumns}
                        processRowUpdate={handleProcessRowUpdate}
                        sx={{ height: "calc(100vh - 260px)", minHeight: 300 }}
                />
            </Card>}

            {activeTab === "players" && <Card sx={{ width: "100%", background: "#fe93bc99", p: 2 }}>
                 <Button
                    onClick={() =>
                        setPlayers((prev: any) => [
                        ...prev,
                        {
                            id: crypto.randomUUID(),
                            pictureUrl: "url here",
                            name: "Player Name",
                            team: "PeaNotts",
                            heroes: [],
                            mainRole: "Flex",
                            secondaryRoles: "None",
                            funFact: "Fun Fact",
                            rank: "Bronze",
                        },])}>
                    Add Player
                </Button>
                <DataGrid
                    rows={players}
                    columns={playerColumns}
                    processRowUpdate={handleProcessRowUpdatePlayer}
                    sx={{ height: "calc(100vh - 260px)", minHeight: 300 }}
                />
            </Card>}
        </Box>
         </>
    )
}
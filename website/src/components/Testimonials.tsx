import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import InfoBox from "./InfoBox";

interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  colour: "mint" | "butter" | "lavender" | "peach" | "sky" | "rose";
  side: "left" | "right";
}

export default function Testimonials() {
  const testimonials: TestimonialItem[] = [
    {
      quote:
        "Towards the end of 2019, we (UWSU) decided we needed to refresh our website … lucky for us, the team at SUMS was more than helpful to ensure the onboarding process was as smooth as possible. ",
      author: "University of Westminster Students' Union",
      role: "Union Leader",
      colour: "lavender",
      side: "left",
    },
    {
      quote:
        "Earlier this year we embarked on a move across to SUMS which included an integration with 4 external platforms: the University student database, our marketing segmentation profile algorithm, the sports centre membership platform and our e-comms software.",
      author: "University of Newcastle Students' Union",
      role: "Union Coordinator",
      colour: "butter",
      side: "right",
    },
    {
      quote:
        "This is the first time in my 5 years at Northampton that I’ve seen such a well organised and information full Welcome page. Thank you to SUMS for all their work!",
      author: "University of Northampton Students' Union",
      role: "Director of Operations",
      colour: "mint",
      side: "left",
    },
  ];

  return (
    <Box sx={{ py: 8 }}>
      {/* Section Header */}
      <Box sx={{ mb: 6, maxWidth: 650 }}>
        <InfoBox
          colour="rose"
          offset={2}
          sx={{ width: "fit-content", transform: "rotate(-1.5deg)", mb: 1.5 }}
        >
          <Typography variant="caption" fontWeight={800} letterSpacing="0.06em">
            UNION VOICES
          </Typography>
        </InfoBox>

        <Typography variant="h2" fontWeight={800} lineHeight={1.1} sx={{ mb: 1.5 }}>
          Heard across campus
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.85 }}>
          Real feedback from the staff and student leaders running their unions on SUMS every day.
        </Typography>
      </Box>

      {/* Alternates*/}
      <Box
        sx={{
          display: "flex",flexDirection: "column",
          gap: 5,maxWidth: "920px",mx: "auto",
        }}
      >
        {testimonials.map((item, idx) => {
          const isLeft = item.side === "left";

          return (
            <Box
              key={idx}
              sx={{display: "flex", justifyContent: isLeft ? "flex-start" : "flex-end", width: "100%",}}
            >
              <InfoBox
                colour={item.colour}
                sx={(theme) => {
                    const isDark = theme.palette.mode === "dark";
                    const borderColor = isDark ? "#ffffff" : "#000000";

                    const fillColor =
                      (theme.palette as any).pastels?.[item.colour]?.main ||
                      (theme.palette as any)[item.colour]?.main ||
                      theme.palette.background.paper;

                    return {
                      position: "relative",
                      width: { xs: "100%", md: "82%" },
                      p: { xs: 3, md: 4 },
                      borderRadius: "4px",
                      overflow: "visible",

                      "&::before": {
                        content: '""',
                        position: "absolute",
                        bottom: "-22px",
                        ...(isLeft ? { left: "34px" } : { right: "34px" }),
                        width: 0,
                        height: 0,
                        borderStyle: "solid",
                        borderWidth: isLeft ? "22px 24px 0 0" : "22px 0 0 24px",
                        borderColor: `${borderColor} transparent transparent transparent`,
                        filter: `drop-shadow(4px 2px 0px ${borderColor})`,
                        zIndex: 1,
                      },
                      
                      "&::after": {
                        content: '""',
                        position: "absolute",
                        bottom: "-17px",
                        ...(isLeft ? { left: "36px" } : { right: "36px" }),
                        width: 0,
                        height: 0,
                        borderStyle: "solid",
                        borderWidth: isLeft ? "19px 21px 0 0" : "19px 0 0 21px",
                        borderColor: `${fillColor} transparent transparent transparent`,
                        zIndex: 2,
                      },
                    };
                  }}
              >
                <Typography variant="h5" fontWeight={700} lineHeight={1.35} sx={{ mb: 2.5 }}>
                  “{item.quote}”
                </Typography>

                <Box
                  sx={{
                    display: "flex",flexDirection: { xs: "column", sm: "row" },
                    justifyContent: "space-between",
                    alignItems: { xs: "flex-start", sm: "center" },
                    gap: 0.5,pt: 1.5,
                    borderTop: "1.5px solid currentColor",
                  }}
                >
                  <Typography variant="subtitle1" fontWeight={800}>
                    {item.author}
                  </Typography>
                  <Typography variant="caption" fontWeight={700} sx={{ opacity: 0.8 }}>
                    {item.role}
                  </Typography>
                </Box>
              </InfoBox>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
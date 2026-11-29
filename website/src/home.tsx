import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import NeoButton from "./components/Button";
import Footer from "./components/Footer";
import HeavyDivider from "./components/HeavyDivider";
import InfoBox from "./components/InfoBox";
import KeyStatsCard from "./components/keyStats";
import Partners from "./components/Partners";
import PlatformModules from "./components/PlatformModules";
import Testimonials from "./components/Testimonials";
import WhySumsSection from "./components/WhySums";
import { SITE_CONFIG } from "./constants";


export default function Home()
{
    return (
        <Box sx={{ p: 4, minHeight: '100vh', maxWidth:SITE_CONFIG.MAX_WIDTH_PX, mx: 'auto', }}>
        <Box sx={{display:"flex", flexDirection:{xs:"column", sm:"column", md:"row"}, gap:1,  
        }}>
          <Box sx={{display: "flex",  flexDirection: "column",alignItems: "flex-start",gap: 2}}>
              <InfoBox colour={"rose"} offset={2}
                sx={{
                  width: "fit-content",
                  transform: "rotate(-1.75deg)",
                  mb: 1,
                }}
              >
                <Typography variant="h6" fontWeight="bold" maxWidth={600}>
                  BY STUDENTS’ UNIONS, FOR STUDENTS’ UNIONS
                </Typography>
              </InfoBox>

              <Typography fontWeight={800} lineHeight={1.05} variant="h3" sx={{ mb: 0.5 }}>
                Run your entire Students' Union under one system
              </Typography>

              <Typography
                variant="h6" fontWeight={400} lineHeight={1.5} fontStyle="italic" sx={{ maxWidth: 520 }}
              >
                Manage 50,000+ memberships, run campus elections, and sync venue EPOS data without the spreadsheet chaos.
              </Typography>

              <Box sx={{ display: "flex", flexDirection: "row", gap: 2,mt: 2,
              }}>
                <NeoButton
                  label="Explore our modules"
                  onClick={() => {}}
                  sx={{ width: "fit-content" }}
                />
                <NeoButton
                  label="Get In Touch"
                  onClick={() => {}}
                  sx={{ width: "fit-content" }}
                />
              </Box>
            </Box>

          <Box sx={{display:"flex", flexDirection:"column", width:{xs:"100%", sm:"100%", md:"50%"}, gap:1, mb:2}}>
            <KeyStatsCard/>
            <Box sx={{display:"flex", flexDirection:"row", width:{xs:"100%", sm:"100%", md:"120%"},
             transform:{xs:"", sm:"", md:"translate(-10%, -10%)"}, gap:1}}> 
              <InfoBox colour="lavender" sx={{width:"100%", transform: "rotate(2.5deg)"}}>
                <Typography variant='body2'>
                  "This is the first time in <b>my 5 years</b> at Northampton that I’ve seen such a well organised and information full Welcome page."
                </Typography>
                <Typography variant="subtitle2">- University of Northampton SU</Typography>
              </InfoBox>
              <InfoBox colour="butter" sx={{width:"50%", transform: "rotate(-3deg);"}}>
                <Typography>Trusted by <b>over 20</b> Student Unions</Typography>
              </InfoBox>
            </Box>
          </Box>
        </Box>
        <Partners></Partners>
        
        <Box id="modules" sx={{ scrollMarginTop: "100px" }}>
          <PlatformModules/>
        </Box>

        <HeavyDivider/>
        
        <Box id="testimonials" sx={{ scrollMarginTop: "100px" }}>
          <Testimonials/>
        </Box>

        <HeavyDivider/>
        
        <Box id="why-sums" sx={{ scrollMarginTop: "100px" }}>
          <WhySumsSection/>
        </Box>

        <HeavyDivider/>
        
        <Box id="footer" sx={{ scrollMarginTop: "100px" }}>
          <Footer/>
        </Box>
      </Box>
    )
}

import { Box, Button, Checkbox, Container, FormControl, FormControlLabel, FormLabel, Grid, InputLabel, MenuItem, Radio, RadioGroup, Select, TextField } from "@mui/material";

function WidgetsExample(){
    return(
        <>
        <Container maxWidth="xs" style={{backgroundColor:'orange',height:'100vh'}}>{/* xs, sm, md,lg,xl*/}
            <Box sx={{
                marginTop:1,
                display:"flex",
                flexDirection:"column",
                alignitems:'center'
            }}>
                <h2>Form</h2 >

                < Box sx = {{mt : 1}} >

                <Grid container spacing ={2}>

                    < Grid item xs ={12}>

                        <TextField variant="outlined"

                        label="Name" fullWidth/>

                    </Grid>
                    <Grid item xs={12}>
                        <TextField variant="outlined"
                        label="Email Address"fullWidth/>
                    </Grid>
                    <Grid item xs={12}>
                        <FormControlLabel control={<Checkbox/>}label="MCA"/>
                        <FormControlLabel control={<Checkbox/>}label="MBA"/>
                        <FormControlLabel control={<Checkbox/>}label="MSC"/>
                    </Grid>
                    <Grid item xs={12}>
                        <FormControl fullWidth>
                            <InputLabel>State</InputLabel>
                            <Select label="State">
                                <MenuItem value={"karnataka"}>Karnataka</MenuItem>
                                <MenuItem value={"kerala"}>Kerala</MenuItem>
                                <MenuItem value={"tamilnadu"}>Tamil Nadu</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12}>
                        <FormControl>
                            <FormLabel>Gender</FormLabel>
                            <RadioGroup defaultValue="female">
                                <FormControlLabel value="female" control={<Radio/>}label="Female"/>
                                <FormControlLabel value="male" control={<Radio/>}label="Male"/>
                                <FormControlLabel value="other" control={<Radio/>}label="Other"/>
                            </RadioGroup>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12}>
                        <Button variant="contained" fullWidth>Submit</Button>
                    </Grid>
                </Grid>
            </Box>
        </Box>
</Container>
</>
    );
}
export default WidgetsExample;
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import LoginGirlImage from '../../assets/Login_girl_image.png';


function LoginPage() {

    const inputProps = {
        step: 300,
    };

    return (
        <>
        <Box display="flex" flexDirection="row" width="100%" alignContent="center" position="absolute" 
        padding="20px 10px 0px 10px"  >
        <Box display="flex" flexDirection="column" border="solid"  padding="50px 150px 0px 150px" >
            <Typography variant="h4" >Login</Typography>
            <Typography variant="caption">Enter your credential to access your account.</Typography>
            <Button variant="contained">Login with Google</Button>
            <Divider sx={{ my: 2 }}> <Typography variant="caption">or</Typography> </Divider>
            <Typography variant="subtitle1" >Email Address</Typography>
            <TextField id="username" placeholder="email@domain.com" variant="outlined" />
            <Typography variant="subtitle1" >Password</Typography>
            <TextField id="password" placeholder="Password" variant="outlined" />
            <Button variant="contained">Login</Button>
            <Typography variant="caption">Don't have an account? Register here.</Typography>
            
        </Box>
        <Box display="flex" flexDirection="column">            
            <img src={LoginGirlImage} ></img>
        </Box>
        </Box>
        </>
    )
}

export default LoginPage;
import Box from '@mui/material/Box';
import Input from '@mui/material/Input';
import TableFooter from '@mui/material/TableFooter';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import CopyrightOutlinedIcon from '@mui/icons-material/CopyrightOutlined';

function FashionFooter() {

    return (
        <>
        <Divider component="li" />
            <Container>
                <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                    <Box sx={{ flexDirection: 'column', flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                        <Typography sx={{ mb: 2 }}>COMPANY INFO</Typography>
                        <Box>    </Box>
                        <Box>About Us</Box>
                        <Box>Latest Posts</Box>
                        <Box>Contact Us</Box>
                        <Box>Shop</Box>
                    </Box>
                    <Box sx={{ flexDirection: 'column', flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                        <Typography sx={{ mb: 2 }}>HELP LINKS</Typography>
                        <Box>Tracking</Box>
                        <Box>Order Status</Box>
                        <Box>Delivery</Box>
                        <Box>Shipping Info</Box>
                        <Box>FAQ</Box>
                    </Box>
                    <Box sx={{ flexDirection: 'column', flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                        <Typography sx={{ mb: 2 }}>USEFUL LINKS</Typography>
                        <Box>Special Offers</Box>
                        <Box>Gift Cards</Box>
                        <Box>Advertising</Box>
                        <Box>Terms of Use</Box>
                    </Box>
                    <Box sx={{ flexDirection: 'column', flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                        <Typography sx={{ mb: 2 }}>GET IN TOUCH</Typography>
                        <Box>
                            <TextField id="standard-basic" label="Enter eMail" variant="standard" />
                            <ChevronRightIcon />
                        </Box>
                    </Box>
                </Box>

            </Container>

            <Divider component="li" />
            <Box sx={{ flexDirection: 'row', flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                <Box>
                    <CopyrightOutlinedIcon fontSize='small' color='disabled'></CopyrightOutlinedIcon>
                </Box>
                <Box>
                    2025 Starlight Fashions
                </Box>

            </Box>

            <Box sx={{ flexDirection: 'row', flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                <Box>
                    Privacy Policy
                </Box>
                <Box>Terms & Conditions
                </Box>
            </Box>



        </>
    )
}

export default FashionFooter
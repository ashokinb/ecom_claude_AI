import { Button, IconButton, Chip } from "@mui/material"
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import StarIcon from '@mui/icons-material/Star';
import styled from "styled-components";

const Card = styled.div`
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.10);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  }
`;

const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: #f5f5f5;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  &:hover img {
    transform: scale(1.05);
  }
`;

const WishlistBtn = styled(IconButton)`
  && {
    position: absolute;
    top: 8px;
    right: 8px;
    background: rgba(255, 255, 255, 0.85);
    padding: 6px;
    &:hover { background: #fff; }
  }
`;

const CardBody = styled.div`
  padding: 14px 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
`;

const ProductTitle = styled.h3`
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  color: #1a1a2e;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const PriceRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Price = styled.span`
  font-size: 18px;
  font-weight: 700;
  color: #e53935;
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 13px;
  color: #f9a825;
  font-weight: 600;
`;

const ActionRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
`;

function ProductCard({prod_imgsrc, prod_title, prod_price, btn_label, event_name}){
    return (
        <Card>
            <ImageWrapper>
                <img src={prod_imgsrc} alt={prod_title} />
                <WishlistBtn size="small" aria-label="add to wishlist">
                    <FavoriteBorderIcon fontSize="small" />
                </WishlistBtn>
            </ImageWrapper>

            <CardBody>
                <ProductTitle>{prod_title}</ProductTitle>

                <Rating>
                    <StarIcon style={{ fontSize: 15 }} />
                    4.2 <span style={{ color: "#999", fontWeight: 400 }}>(128)</span>
                </Rating>

                <PriceRow>
                    <Price>{prod_price}</Price>
                    <Chip label="In Stock" size="small" color="success" variant="outlined" />
                </PriceRow>

                <ActionRow>
                    <Button
                        variant="contained"
                        startIcon={<AddShoppingCartIcon />}
                        onClick={event_name}
                        size="small"
                        sx={{ flex: 1, borderRadius: "8px", textTransform: "none", fontWeight: 600 }}
                    >
                        {btn_label || "Add to Cart"}
                    </Button>
                </ActionRow>
            </CardBody>
        </Card>
    )
}

export default ProductCard
'use client';
import React, { useEffect } from 'react';
import { Box, Container, Typography, Button, Grid, Card, CardMedia, CardContent, AppBar, Toolbar } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, Navigation } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// اصلاح تنظیمات Swiper
const SwiperOptions = {
  modules: [Pagination, Autoplay, Navigation],
  spaceBetween: 10,
  slidesPerView: 1,
  loop: true,
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
  pagination: {
    clickable: true,
    dynamicBullets: true,
  }
};

// اصلاح آرایه محصولات با مسیر صحیح عکس‌ها
const featuredProducts = [
  { name: 'سبد چوبی گرد', price: '۸۵٬۰۰۰ تومان', image: './pics/p5.webp' },
  { name: 'گوشتکوب دو طرفه ', price: '۱۲۰٬۰۰۰ تومان', image: './pics/goosht 2trafe .jpg' },
  { name: 'نمکدان', price:'۱۰۰٬۰۰۰ تومان', image: './pics/p3.webp' },
  { name: 'جا قاشقی چوبی', price: '۶۵٬۰۰۰ تومان', image: './pics/ja ghashoghi .jpg' },
  { name: 'جاکلیدی نگین', price: '۱۰۵٬۰۰۰ تومان', image: './pics/ja kelidi negin.jpg' },
  { name: 'قاشق چوبی', price: '۴۵٬۰۰۰ تومان', image: './pics/p4.webp' }, 
  { name: 'نمکدان', price: '۹۸٬۰۰۰ تومان', image: '/pics/p.webp' },
  { name: "آینه سنتی", price: "۱۶۰٬۰۰۰ تومان", image: "./pics/mirror mahnaz.jpg" },
  { name: 'زرافه', price: '۳۸۰٬۰۰۰ تومان', image: './pics/zarafe.jpg' },  
  { name: 'سبد صورتی گرد', price: '۸۵٬۰۰۰ تومان', image: './pics/p6.webp' },


];
export async function getFeaturedProducts() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/data/products.json`);
  const products = await res.json();
  return products.slice(0, 3); // فقط ۳ محصول اول
}
import { useSwiper } from 'swiper/react'; 

export default function HomePage() {
  useEffect(() => {
    const swiper = document.querySelector('.swiper').swiper;
    return () => {
      if (swiper) swiper.destroy();
    };
  }, []);

  return (
    <>
      <AppBar position="static" sx={{ bgcolor: '#4E342E' }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            تکچین کالا
          </Typography>
          <ShoppingCartIcon />
        </Toolbar>
      </AppBar>

      <Box sx={{ bgcolor: '#eddda9ff', py: 2, minHeight: '50vh' }}>
        <Container maxWidth="lg">
          <Box sx={{ 
            display: 'flex', 
            flexDirection: { xs: 'column', md: 'row' },
            gap: 4,
            alignItems: 'center'
          }}>
            <Box sx={{ flex: 1, width: '100%' }}>
              <Swiper 
                {...SwiperOptions}
                style={{ 
                  width: '100%',
                  height: '650px',
                  borderRadius: '10px',
                  '--swiper-pagination-color': '#6D4C41',
                  '--swiper-pagination-bullet-inactive-color': '#D7CCC8'
                }}
              >
                {['./pics/gooshtkoob2.jpg', './pics/ghashogh asal-1.jpg', './pics/Untitled - Copy.png', './pics/ghashogh choobi koochak 2.jpg'].map((src, idx) => (
                  <SwiperSlide key={idx}>
                    <img
                      src={src}
                      alt={`محصول ${idx + 1}`}
                      style={{
                        width: '100%',
                        height: '100%',
                        borderRadius: '10px',
                        objectFit: 'cover'
                      }}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </Box>

            {/* متن سمت چپ */}
            <Box sx={{ 
              flex: 1,
              textAlign: { xs: 'center', md: 'right' },
              marginLeft: { xs: 0, md: 'auto' },  // برای انتقال به چپ
              maxWidth: { xs: '100%', md: '600px' }, // افزایش عرض
              
            }}>
              <Typography variant="h3" gutterBottom>
                الهام‌گرفته از اصالت
              </Typography>
              <Typography variant="body1" paragraph>
                محصولات چوبی و سنتی دست‌ساز برای زیبایی خانه‌ی شما.
              </Typography>
              <Button 
                variant="contained" 
                size="large" 
                sx={{ 
                  bgcolor: '#6D4C41',
                  '&:hover': {
                    bgcolor: '#5D4037'
                  }
                }}
              >
                خرید کنید
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>


      <Container sx={{ py: 2 }}>
        <Typography variant="h4" gutterBottom>
          محصولات پیشنهادی
        </Typography>
        <Grid container spacing={4}>
          {featuredProducts.map((product, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card>
                <CardMedia component="img" image={product.image} height="250" alt={product.name} />
                <CardContent>
                  <Typography variant="h6">{product.name}</Typography>
                  <Typography color="text.secondary">{product.price}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box sx={{ bgcolor: '#EFEBE9', py: 6 }}>
        <Container>
          <Box sx={{ 
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 4,
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            {/* متن سمت راست */}
            <Box sx={{ 
              flex: 1,
              textAlign: { xs: 'center', md: 'right' }
            }}>
              <Typography variant="h5" gutterBottom>
                ۲۵٪ تخفیف روی همه چیز
              </Typography>
              <Typography variant="body1" paragraph>
                ظروف و سبدهای متنوع برای همه سلیقه‌ها
              </Typography>
              <Button variant="outlined">
                مشاهده فروش ویژه
              </Button>
            </Box>

            {/* عکس سمت چپ */}
            <Box sx={{ 
              flex: 1,
              display: 'flex',
              justifyContent: { xs: 'center', md: 'flex-start' }
            }}>
              <img 
                src="./pics/ja ghashoghi 1.jpg" 
                alt="فروش ویژه" 
                style={{ 
                  width: '50%',
                  borderRadius: 16,
                  objectFit: 'cover'
                }} 
              />
            </Box>
            <Box>
              <img 
                src="./pics/logo.png" 
                alt="Logo"
                style={{ 
                  width: '200px',
                  height: '200px',
                  borderRadius: '50%',
                }} 
              />
            </Box>
          </Box>
        </Container>
        </Box>

      <Box sx={{ bgcolor: '#D7CCC8', py: 4 }}>
        <Container>
          <Grid container spacing={2} justifyContent="space-around">
            <Grid item>
              <Typography>ارسال رایگان</Typography>
              <Typography variant="body2">برای سفارش‌های بالای ۲۰۰ هزار تومان</Typography>
            </Grid>
            <Grid item>
              <Typography>بازگشت کالا</Typography>
              <Typography variant="body2">تا ۷ روز بدون قید و شرط</Typography>
            </Grid>
            <Grid item>
              <Typography>پشتیبانی آنلاین</Typography>
              <Typography variant="body2">۷ روز هفته / ۲۴ ساعته</Typography>
            </Grid>
            <Grid item>
              <Typography>پرداخت امن</Typography>
              <Typography variant="body2">امکان پرداخت با کارت‌های عضو شتاب</Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </>
  );
}

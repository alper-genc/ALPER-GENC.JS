new Promise((resolve, reject) => {
    const loadScript = (src) => {
        return new Promise((res, rej) => {
            const script = document.createElement("script");
            script.onload = res;
            script.onerror = rej;
            script.src = src;
            script.type = "text/javascript";
            document.getElementsByTagName("head")[0].appendChild(script);
        });
    };
    loadScript("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.8.1/js/all.min.js") 
    .then(resolve)
    .catch(reject);
    
}).then(addCarousel) 
.catch(error => { 
    console.error("Beklenmeyen bir hata oluştu:", error);
});

function addCarousel() {
    if(document.querySelector('link[rel="canonical"]')?.getAttribute('href') === "https://www.e-bebek.com") {
        let items = []; 
        let sliderInfo = { currentSlide: 5, shownItem: 5, productWidth: 244 }; 
        const heartIcons = {
            empty: `<img id="my-default-favorite" src="https://cdn06.e-bebek.com/assets/toys/svg/heart-outline.svg" alt="heart" class="my-heart-empty">`,
            filled: `<img src="https://cdn06.e-bebek.com/assets/toys/svg/heart-orange-filled.svg" alt="heart fill" class="my-heart-filled">`,
            emptyHover: "https://cdn06.e-bebek.com/assets/toys/svg/heart-orange-outline.svg",
            filledHover: "https://cdn06.e-bebek.com/assets/toys/svg/heart-orange-outline.svg" 
        };

        let html = `<div class="my-container">
            <div class="my-btn-left"></div>
            <div class="my-btn-right"></div>
            <div class="my-header">
                <div class="my-title">
                    <h2 class="my-title-primary">Beğenebileceğinizi düşündüklerimiz</h2>
                </div>
            </div>
            <div class="my-carousel">
                <div class="my-products"></div>
            </div>
        </div>`;
        
        let css = `.my-container {
            display: flex;
            flex-direction: column;
            padding-top: 20px;
            padding-bottom: 50px;
            min-width: 0 !important;
            width: 1320px;
            margin-right: auto;
            margin-left: auto;
            max-width: 1320px;
            position: relative;
            gap: 20px;
        }
        .my-products .my-product {
            width: calc((1320px / 5) - 20px);
        }
        
        .my-btn-left {
            position: absolute;
            top: 50%;
            background: url(https://cdn06.e-bebek.com/assets/toys/svg/arrow-left.svg) no-repeat;
            width: 40px;
            height: 40px;
            aspect-ratio: 1;
            border-radius: 50%;
            background-color:rgb(255, 255, 255);
            background-position: 50%;
            left: -65px;
            box-shadow: 0 6px 2px 0 #b0b0b003,0 2px 9px 0 #b0b0b014,0 2px 4px 0 #b0b0b024,0 0 1px 0 #b0b0b03d,0 0 1px 0 #b0b0b047;
        }

        .my-btn-right {
            position: absolute;
            top: 50%;
            aspect-ratio: 1;
            background: url(https://cdn06.e-bebek.com/assets/toys/svg/arrow-right.svg) no-repeat;
            background-color:rgb(255, 255, 255); 
            background-position: 50%;
            right: -65px;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            box-shadow: 0 6px 2px 0 #b0b0b003,0 2px 9px 0 #b0b0b014,0 2px 4px 0 #b0b0b024,0 0 1px 0 #b0b0b03d,0 0 1px 0 #b0b0b047;
        }
        .my-header {
            width: 100%;
        }
        .my-title {
            display: flex;
            align-items: center;
            justify-content: space-between;
            background-color: #fef6eb;
            padding: 25px 67px;
            border-top-left-radius: 35px;
            border-top-right-radius: 35px;
            font-family: Quicksand-Bold;
            font-weight: 700;
        }
        .my-title-primary {
            font-family: Quicksand-Bold;
            font-size: 3rem;
            font-weight: 700;
            line-height: 1.11;
            color: #f28e00;
            margin: 0;
        }
        .my-carousel {
            box-shadow: 15px 15px 30px 0 #ebebeb80;
            background-color: #fff;
            border-bottom-left-radius: 35px;
            border-bottom-right-radius: 35px;
            display: flex;
            overflow: hidden;
        }
        .my-products {
            display: flex;
            gap: 20px;
            transition: transform .3s ease-in-out;
        }
        .my-product {
            width: 242px;
            border: 1px solid #ededed;
            border-radius: 10px;
            position: relative;
            margin-left: 0px;
            margin-bottom: 30px;
            transition: all 0.3s ease;
            font-family: Poppins, "cursive";
            color: #7d7d7d;
        }
        .my-product:hover {
            border:1px solid #f28e00;
            box-shadow: inset 0 0 0 2px #f28e00;
            cursor: pointer;
        }
        .my-product-fav {
            position: absolute;
            right: 15px;
            top: 10px;
            cursor: pointer;
            background-color: #fff;
            border-radius: 50%;
            box-shadow: 0 2px 4px 0 #00000024;
            width: 50px;
            height: 50px;
            z-index: 1;
        }
        #my-default-favorite {
            width: 25px;
            height: 25px;
            position: absolute;
            top: 13px;
            right: 12px;
            display: block;
        }
        .my-product-fav img {
            width: 50px;
            height: 50px;
            display: block;
            transition: opacity .3s ease-in-out;
            max-width: 100% !important;
            object-fit: contain;
        }
        .my-product-fav img.hovered {
            display: none;
        }
        .my-product img {
            display: block;
            width: 100%;
            margin-bottom: 26px;
        }
        .my-product-image img {
            max-height: 100%;
            object-fit: contain;
            transform: scale(1);
            opacity: 1;
            transition: all .6s;
            padding: 24px;
        }
        .my-product-name {
            padding-left: 24px;
            padding-right: 28px;
            margin-bottom: 30px;
        }
        .my-product-name-text {
            font-size: 1.2rem;
            height: 42px;
            overflow: hidden;
        }
        .my-product-discount {
            padding-left: 24px;
            padding-bottom: 12px;
        }
        .my-product-discount-old {
            font-size: 1.4rem;
            font-weight: 500;
            text-decoration: line-through;
        }
        .my-product-discount-percent {
            color: #00a365;
            font-size: 18px;
            font-weight: 700;
            display: inline-flex;
            justify-content: center;
            margin-left: .5rem !important;
        }
        .my-product-discount-icon {
            display: inline-block;
            height: 22px;
            font-size: 22px;
            margin-left: 3px;
        }
        .my-product-price {
            position: relative;
            display: flex;
            justify-content: flex-end;
            flex-direction: column;
            height: 43px;
            padding: 24px;
        }
        .my-product-price-text {
            display: block;
            width: 100%;
            font-size: 2.2rem;
            font-weight: 600;
        }
        .my-product-indirim {
            min-height: 70px;
            padding-left: 13.5px;
            margin-bottom: 40px;
        }
        .my-product-indirim p {
            background: #eaf8f3;
            color: #4bb788;
            border-radius: 15px;
            width: -moz-fit-content;
            width: fit-content;
            padding: 5.5px 9px 4.5px;
            font-weight: 600;
            font-size: 1.08rem;
        }
        .my-product-indirim p:last-child {
            margin-bottom: 0;
        }
        .my-sepet {
            padding-bottom: 13px;
            padding: 0 17px 17px;
            position: relative;
            display: flex;
            justify-content: flex-end;
            flex-direction: column;
            height: 43px;
        }
        .my-sepet-buton {
            position: relative;  
            z-index: 2;
            margin-top: 19px;
            width: 100%;
            padding: 15px 20px;
            border-radius: 37.5px;
            background-color: #fff7ec;
            color: #f28e00;
            font-family: Poppins, "cursive";
            font-size: 1.4rem;
            font-weight: 700;
            margin-top: 25px;
            cursor: pointer;
            transition: all 0.3s ease;
            border: none;
        }
        .my-sepet-buton:hover {
            background-color: #f28e00;
            color: #fff;
        }
        @media (max-width: 1580px) {
            .my-container {
                width: 1320px;
            }
            .my-products .my-product {
                width: calc((1320px / 5) - 20px);
            }
        }
        @media (max-width: 1480px) {
            .my-container {
                width: 1296px;
            }
            .my-products .my-product {
                width: calc((1296px / 4) - 48px);
            }
        }
        @media (max-width: 1280px) {
            .my-container {
                width: 930px;
            }
            .my-products .my-product {
                width: calc((930px / 3) - 20px);
            }
        }
        @media (max-width: 992px) {
            .my-container {
                width: 720px;
            }
            .my-products .my-product {
                width: calc((720px / 2) - 20px);
            }
        }
        @media (max-width: 768px) {
            .my-container {
                width: 690px;
            }
            .my-products .my-product {
                width: calc((690px / 2) - 20px);
            }
        }
        @media (max-width: 576px) {
            .my-container {
                width: 400px;
            }
            .my-products .my-product {
                width: calc((400px/2) - 20px);
            }
        }
        `
        //getData'dan api'den datayı çekiyorum. localstorage'e kaydediyorum. 
        async function getData() {
            const url = "https://gist.githubusercontent.com/sevindi/8bcbde9f02c1d4abe112809c974e1f49/raw/9bf93b58df623a9b16f1db721cd0a7a539296cf0/products.json";
            try {
                const response = await fetch(url);
                if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
                }

                let json = await response.json();
                json = json.map(item => {
                    item.isFav = false; 
                    return item;
                })
                localStorage.setItem("myEbebekItems", JSON.stringify(json)); 
                return json;
            } catch (error) {
                console.error(error.message);
            }
        }

        //Eğer öncesinde Data çekilmişse localstorageden alıyorum, çekilmemişse getData ile çekiyorum 
        async function loadItems() {
            const cached = localStorage.getItem("myEbebekItems");

            if(cached) { 
                items = JSON.parse(cached);
            } else { 
                items = await getData();
            }
        };

        //Daha önce eklenmiş component varsa temizliyorum.  Calistirmadan once temizlenmesi için.
        function clearComponents() {
            document.querySelectorAll(".my-css").forEach(el => el.remove());
            document.querySelectorAll(".my-container").forEach(el => el.remove());
        }
        //Componenti ekliyorum. Daha sonra css'i head'e ekliyorum. 
        function addComponents() {
            const style = document.createElement('style');
            style.className = 'my-css';
            style.textContent = css;
            document.head.appendChild(style);
             // Ana sayfadaki Bannerin altina (Section1 class'lı) elementin altına ekliyorum
            const section1 = document.querySelector('.Section1');
            if (section1) {
                section1.insertAdjacentHTML('afterend', html); 
            }
        }
        function addItems(arr) {
            arr.forEach(item => {
                const heart = item.isFav ? heartIcons.filled : heartIcons.empty; 
                
                const hasDiscount = item.price < item.original_price; 
                const discountRate = hasDiscount ? Math.floor(100 - ((item.price * 100) / item.original_price)) : 0; 
                
                const discountHTML = hasDiscount ? 
                    `<div class="my-product-discount">
                        <span class="my-product-discount-old">${item.original_price} TL</span>
                        <span class="my-product-discount-percent">%${discountRate}
                            <i class="my-product-discount-icon icon-decrease"></i>
                        </span>
                    </div>` : '';
                
                const margins = hasDiscount ? 
                    { indirim: 'style="margin-bottom: 0;"', name: 'style="margin-bottom: -12px;"', price: 'style="margin-bottom: 36px;"' } :
                    { indirim: '', name: '', price: '' };
                
                let itemHTML = `<div class="my-product" data-url="${item.url}">
                    <div class="my-product-fav">${heart}</div>
                    <div class="my-product-image">
                        <img class="my-image-element" alt="${item.name}" src="${item.img}">
                    </div>
                    <div class="my-product-name" ${margins.name}>
                        <h2 class="my-product-name-text">
                            <b>${item.brand} -</b><span> ${item.name}</span>
                        </h2>
                    </div>
                    ${discountHTML}
                    <div class="my-product-price" ${margins.price}>
                        <span class="my-product-price-text">${item.price} TL</span>
                    </div>
                    <div class="my-product-indirim" ${margins.indirim}></div>
                    <div class="my-sepet">
                        <button type="submit" class="my-sepet-buton">Sepete Ekle</button>
                    </div>
                </div>`;

                document.querySelector(".my-products").insertAdjacentHTML('beforeend', itemHTML);  
            });
        }
        
        function getItemFromElement(element) {
            const itemLink = element.closest(".my-product").dataset.url;
            return items.find(item => item.url === itemLink);
        }

        function updateHeartIcon(img, isFav, isHover = false) {
            if (isHover) {
                img.setAttribute("src", isFav ? heartIcons.filledHover : heartIcons.emptyHover);
                if (!isFav) img.removeAttribute('id'); 
            } else {
                img.setAttribute("src", isFav ? "https://cdn06.e-bebek.com/assets/toys/svg/heart-orange-filled.svg" : "https://cdn06.e-bebek.com/assets/toys/svg/heart-outline.svg");
                if (isFav) {
                    img.removeAttribute('id'); 
                } else {
                    img.setAttribute('id', 'my-default-favorite'); 
                }
            }
        }
        const responsiveConfig = [
            { maxWidth: 576, columns: 2 },
            { maxWidth: 768, columns: 2 },
            { maxWidth: 992, columns: 2 },
            { maxWidth: 1280, columns: 3 },
            { maxWidth: 1480, columns: 4 },
            { maxWidth: 1580, columns: 5 },
            { maxWidth: Infinity, columns: 5 }
        ];
        function handleEventListenerSet() { 
            document.querySelectorAll(".my-product").forEach(product => {
                product.addEventListener("click", function () {
                    const url = this.dataset.url;
                    if (url) window.open(url, "_blank");
                });
            });

            document.querySelectorAll(".my-sepet-buton").forEach(button => {
                button.addEventListener("click", (e) => e.stopPropagation()); 
            });
            
            document.querySelectorAll(".my-product-fav").forEach(fav => {
                fav.addEventListener("click", function (e) {
                    e.stopPropagation();
                    const curItem = getItemFromElement(this);
                    const img = this.querySelector("img");
                    
                    curItem.isFav = !curItem.isFav; 
                    updateHeartIcon(img, curItem.isFav);
                    localStorage.setItem("myEbebekItems", JSON.stringify(items)); 
                });
            });

            document.querySelectorAll(".my-product-fav").forEach(fav => {
                fav.addEventListener("mouseenter", function () {
                    const curItem = getItemFromElement(this);
                    updateHeartIcon(this.querySelector("img"), curItem.isFav, true);
                });

                fav.addEventListener("mouseleave", function () {
                    const curItem = getItemFromElement(this);
                    updateHeartIcon(this.querySelector("img"), curItem.isFav, false);
                });
            });
            // Tarayıcı boyutuna göre gösterilecek ürün sayısı ve ürün genişliği
            window.addEventListener('resize', () => {
                const width = window.innerWidth;
                const config = responsiveConfig.find(c => width <= c.maxWidth) || responsiveConfig[0];
                
                sliderInfo.shownItem = config.columns; 
                const productElement = document.querySelector(".my-product");
                if (productElement) {
                    const styles = window.getComputedStyle(productElement);
                    sliderInfo.productWidth = productElement.offsetWidth + 
                        parseInt(styles.marginLeft) + parseInt(styles.marginRight);
                }
                
                const translateX = -(sliderInfo.currentSlide - sliderInfo.shownItem) * sliderInfo.productWidth;
                const productsElement = document.querySelector(".my-products");
                if (productsElement) {
                    productsElement.style.transform = `translateX(${translateX}px)`;
                }
            });

            function updateSliderPosition(offset = 0) {
                const translateX = -((sliderInfo.currentSlide - sliderInfo.shownItem) * sliderInfo.productWidth) + offset;
                const productsElement = document.querySelector(".my-products");
                if (productsElement) {
                    productsElement.style.transform = `translateX(${translateX}px)`;
                }
            }

            const leftButton = document.querySelector(".my-btn-left");
            const rightButton = document.querySelector(".my-btn-right");
            
            if (leftButton) {
                leftButton.addEventListener("click", () => {
                    if (sliderInfo.currentSlide > sliderInfo.shownItem) { 
                        sliderInfo.currentSlide--;
                        updateSliderPosition();
                    }
                });
            }
            
            if (rightButton) {
                rightButton.addEventListener("click", () => {
                    if (sliderInfo.currentSlide < items.length) { 
                        sliderInfo.currentSlide++;
                        updateSliderPosition(-24); 
                    }
                });
            }
        }
       
        async function init() {
            await loadItems();
            clearComponents();
            addComponents();
            addItems(items);
            handleEventListenerSet();
        };
        init();

    } else {
        console.log("wrong page"); 
    }
};
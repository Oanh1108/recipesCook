
    var giohang= new Array();

    function themvaogiohang(x)
    {
        x.innerHTML=('<i class="fa-solid fa-bookmark"></i>');
        var boxma= x.parentElement.parentElement.children;

        var img= boxma[0].children[0].children[0].children[0].src;
        var tenma= boxma[1].children[0].children[0].innerText;
        var tg= boxma[1].children[1].innerHTML;
        var mota= boxma[1].children[3].innerText;
        var btn= boxma[1].children[4].outerHTML;

        console.log(tg);
        console.log(btn);

        
        var ma= new Array(img, tenma, tg, mota, btn);

        // Lấy dữ liệu giỏ hàng từ Session Storage (nếu đã có)
        var giohang = JSON.parse(sessionStorage.getItem("giohang")) || [];
        var kt= 0;
        for(let i=0; i<giohang.length; i++)
        {
            if(tenma=== giohang[i][1])
            {
                kt=1;
                giohang.splice(i, 1);
                giohang.unshift(ma);
                break;
            }
        }
        if(kt=== 0)
        {
            giohang.unshift(ma);
        }
        
        console.log(JSON.stringify(giohang)); // In ra dữ liệu món ăn trước khi lưu vào sessionStorage
        
        sessionStorage.setItem("giohang", JSON.stringify(giohang));

        console.log(giohang);
    }
    


    function hienthigiohang(event) {
        event.preventDefault();
        window.location.href = "../HTML/Giohang.html";
    }
    

    function themvaobang()
    {
        var gh= sessionStorage.getItem("giohang");
        
        var giohang1= JSON.parse(gh);
        console.log(giohang1);

        var thongtinma= '';
        for (let i = 0; i < giohang1.length; i++)
        {
            var thongtinma='<tr>'+
                                '<td>'+giohang1[i][1]+'</td>'+
                                '<td>'+giohang1[i][2]+'</td>'+
                                '<td><img src="'+giohang1[i][0]+'" alt=""></td>'+
                            '</tr>'
            console.log(thongtinma);
            $("table tbody").append(thongtinma);
        }
    }

    function xoakhoigiohang1(x)
    {
        x.innerHTML=('<i class="fa-regular fa-bookmark"></i>');
        
        var boxma= x.parentElement.parentElement.children;
        var tenma= boxma[1].children[0].children[0].innerText;

        var giohang = JSON.parse(sessionStorage.getItem("giohang")) || [];

        for (let i = 0; i < giohang.length; i++)
        {
            if(tenma=== giohang[i][1])
            {
                giohang.splice(i, 1);
                break;
            }
        }
        sessionStorage.setItem("giohang", JSON.stringify(giohang));
        window.location.href= "../HTML/Giohang.html"
        
    }

    function xoakhoigiohang(x)
    {
        x.innerHTML=('<i class="fa-regular fa-bookmark"></i>');
        
        var boxma= x.parentElement.parentElement;
        var tenma= boxma.children[1].children[0].children[0].innerText;

        var giohang = JSON.parse(sessionStorage.getItem("giohang")) || [];

        boxma.parentElement.remove();

        for (let i = 0; i < giohang.length; i++)
        {
            if(tenma=== giohang[i][1])
            {
                giohang.splice(i, 1);
                break;
            }
        }
        console.log(giohang);
        sessionStorage.setItem("giohang", JSON.stringify(giohang));
        
        
    }



    function themvaodanhsachma()
    {
        var gh= sessionStorage.getItem("giohang");
        var giohang= JSON.parse(gh);
        console.log(giohang);

        var thongtinma= '';
        for (let i = 0; i < giohang.length; i++)
        {
            var thongtinma= '<div class="col">'+
                                '<div class="card">'+
                                    '<div class="hover13 column">'+
                                        '<div>'+
                                            '<figure><img src="'+giohang[i][0]+'" class="card-img-top w-100" style="height: 250px;" alt="..."></figure>'+
                                        '</div>'+
                                    '</div>'+
                                    '<div class="card-body naungay">'+
                                        '<h5 class="card-title text-center"><b>'+giohang[i][1]+'</b></h5>'+
                                        '<p class="text-center">'+giohang[i][2]+'</p>'+
                                        '<center><hr class="justify-content-center" style="width: 80px"></center>'+
                                        '<p class="card-text">'+giohang[i][3]+'</p>'+
                                        ''+giohang[i][4]+''+
                                        '<button class="btn" type="button" style="float: right" onclick="xoakhoigiohang(this)"><i class="fa-solid fa-bookmark"></i></button>'+
                                    '</div>'+
                                '</div>'+
                            '</div>'

            console.log(thongtinma);
            $("#danhsachma").append(thongtinma);
        }
    }



    
    
    
        

       

        
        var menu= [
            {name: "Bánh pía", link: "../HTML/Banhpia.html"},
            {name: "Bánh cam", link: "../HTML/Banhcam.html"},
            {name: "Sinh tố dâu", link: "../HTML/SinhToDau.html"},
            {name: "Bánh flan", link: "../HTML/Banhflan.html"},
            {name: "Đậu hủ nhồi thịt sốt cà chua", link: "../HTML/Dauhunhoithit.html"},
            {name: "Bánh ít", link: "../HTML/Banhit.html"},
            {name: "Canh chua", link: "../HTML/Canhchua.html"},
            {name: "Bánh rế", link: "../HTML/Banhre.html"},
            {name: "Chè trôi nước", link: "../HTML/Chetroinuoc.html"},
            {name: "Gà xào xả ớt", link: "../HTML/Gaxaoxaot.html"},
            {name: "Kem sầu riêng", link: "../HTML/KemSâuRiêng.html"},
            {name: "Mì xào bò", link: "../HTML/Mixaobo.html"},
            {name: "Soda dâu tằm", link: "../HTML/SodaDauTam.html"},
            {name: "Súp cua", link: "../HTML/Supcua.html"},
            {name: "Sườn sào chua ngọt", link: "../HTML/Suonxaochuangot.html"},
            {name: "Sữa chua", link: "../HTML/Suachua.html"},
            {name: "Sandwich trứng mayonaise", link: "../HTML/Sandwich trứng mayonaise.html"},
            {name: "Sữa đậu nành", link: "../HTML/Suadaunanh.html"},
            {name: "Trà chanh hoa đậu biếc", link: "../HTML/Trachanhhoadaubiec.html"},
            {name: "Chè bà ba", link: "../HTML/CheBaBa.html"},
            {name: "Bánh bao nhân thịt", link: "../HTML/Banhbaonhanthittrung.html"},
            {name: "Bánh tai yến", link: "../HTML/BanhTaiYen.html"},
            {name: "Cớm rang trứng", link: "../HTML/Comrangtrung.html"},
            {name: "Chè bưởi", link: "../HTML/CheBuoi.html"},
            {name: "Soda việt quất", link: "../HTML/SodaVietQuat.html"},
            {name: "Cá diêu hồng chiên nước mắm", link: "../HTML/CaDieuHongchiennuocmam.html"},
            {name: "Trà xoài", link: "../HTML/Traxoaingam.html"},
            {name: "Chè thái", link: "../HTML/Chethai.html"},
            {name: "Trà mận", link: "../HTML/TraMan.html"},
            {name: "Bánh trung thu dẻo nhân sữa dừa", link: "../HTML/Banhtrungthu.html"},
            {name: "Bánh bò", link: "../HTML/Banhbo.html"},
            {name: "Bánh dày", link: "../HTML/Banhday.html"},
            {name: "Sinh tố bơ", link: "../HTML/Sinhtobo.html"},
            {name: "Nước ép dưa hấu", link: "../HTML/Nuocepduahau.html"},
            {name: "Nước ép cà rốt", link: "../HTML/Nuocepcarot.html"},
            {name: "Cháo sườn", link: "../HTML/Chaosuon.html"},
            {name: "Mì quảng", link: "../HTML/MiQuang.html"},
            {name: "Bánh mì chả cá", link: "../HTML/Banhmichaca.html"},
            {name: "Chả lụi Lagi", link: "../HTML/Chalui.html"},
            {name: "Trứng kho nước tương", link: "../HTML/TrungKho.html"},
            {name: "Canh cải thảo", link: "../HTML/CanhCaiThao.html"},
            {name: "Rau câu lá dứa", link: "../HTML/RauCauLaDua.html"},
            {name: "Thạch dừa non tươi", link: "../HTML/ThachDuaNonTuoi.html"},
            {name: "Pana cotta xoài", link: "../HTML/PanaCottaXoai.html"},
            {name: "Chè bánh lọt", link: "../HTML/CheBanhLot.html"},
            {name: "Chè mè đen", link: "../HTML/CheMeDen.html"},
            {name: "Chè khúc bạch", link: "../HTML/CheKhucBach.html"},
            {name: "Chè xoài nếp lá cẩm", link: "../HTML/CheXoaiNepCam.html"},
        ];
        console.log(menu);

        function timkiem()
        {
            var filter= $("#search").val().toUpperCase();

            $("#myMenu").empty();
            $("#myMenu").css("display", "block");
            for (let i = 0; i < menu.length; i++) {
                if (menu[i].name.toUpperCase().indexOf(filter)>-1)
                {
                    var li= $('<li><a href="'+menu[i].link+'">'+menu[i].name+'</a></li>');
                    $("#myMenu").append(li);
                }
            }
        }
        
        $("#myMenu").on("click", function()
        {
            // Ẩn ul#myMenu khi click vào một mục trong danh sách
            $(this).css("display", "none");
        });

        $(document).on("click", function(event)
        {
            var search= $("#search");
            var myMenu= $("#myMenu");

            // Kiểm tra nếu không phải là click vào ô tìm kiếm 
            if(event.target !== search.get(0))
            {
                // Ẩn ul#myMenu khi click ra ngoài danh sách
                myMenu.css("display", "none");
            }
        });
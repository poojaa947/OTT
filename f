 #slider{
            overflow: hidden;
        }
        #slider figure{
            position:relative;
            width: 500%;
            margin:0;
            left:0;
            animation: 20s slider infinite; 

        }
        #slider figure img{
            float:left;
            width: 20%;
        }
         @keyframes slider {
             0%{
                left:0;
             }  
             20%{
                left:0;
             }     
             25%{
                left:-100%;
             }     
             45%{
                left:100%;
             }     
             50%{
                left:-200%;
             }     
             70%{
                left:-200%;
             }     
             75%{
                left:-300%;
             }  
             95%{
                left:-300%;
             } 
             100%{
                left:-400%;
             }            
          }
          <img src="img/sr6.png" >


          <div class="featured-content"
            style="background: linear-gradient(to bottom, rgba(0,0,0,0), #151515),url('img/d2.jpg');"
            >
            <img class="featured-title" src="img/d5.jpg" alt="">
            <p class="featured-desc">Doraemon (ドラえもん) is a Japanese manga series written and illustrated 
               by Fujiko F. Fujio. 
               First serialized in 1969, the manga's chapters were collected in 45 
               tankōbon volumes published by Shogakukan from 1974 to 1996.
                The story revolves around an earless robotic cat named Doraemon, 
               who travels back from the 22nd century to help a boy named Nobita Nobi.
             </p>
             <button class="featured-button">WATCH</button>
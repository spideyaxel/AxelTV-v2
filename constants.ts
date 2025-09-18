import { Category } from './types';

export const ALL_CATEGORIES: Category[] = ['News', 'Sports', 'Music', 'Lifestyle', 'Kids', 'Movies', 'Animation', 'General', 'Business', 'Science', 'Documentary', 'Entertainment', 'Religious', 'Culture', 'Education', 'Comedy', 'Classic', 'Relax', 'Legislative'];

export const M3U_CONTENT = `
#EXTM3U
#EXTINF:-1 tvg-id="France24.fr" tvg-name="France 24" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/c/c1/France_24_logo_%282013%29.svg" group-title="news",France 24
https://live.france24.com/hls/live/2037222-b/F24_AR_HI_HLS/master_5000.m3u8
#EXTINF:-1 tvg-id="TraceUrban.fr" tvg-name="Trace Urban" tvg-logo="https://i.postimg.cc/28ctqry6/traceurban.png" group-title="music",Trace Urban
https://lightning-traceurban-samsungau.amagi.tv/playlist.m3u8
#EXTINF:-1 tvg-id="LEquipe.fr" tvg-name="L'Equipe" tvg-logo="https://i.imgur.com/t35zhM9.png" group-title="sports",L'Equipe
https://raw.githubusercontent.com/ipstreet312/freeiptv/master/ressources/dmotion/py/eqpe/equipe.m3u8
#EXTINF:-1 tvg-id="FashionTVEurope.fr" tvg-name="FashionTV Europe" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Fashion_TV_logo.svg/512px-Fashion_TV_logo.svg.png" group-title="lifestyle",FashionTV Europe
https://68f1accef2154d2195cae87dec183843.mediatailor.us-east-1.amazonaws.com/v1/master/44f73ba4d03e9607dcd9bebdcb8494d86964f1d8/RakutenTV-eu_FashionTV/playlist.m3u8
#EXTINF:-1 tvg-id="TraceSportStars.fr" tvg-name="Trace Sport Stars" tvg-logo="https://i.postimg.cc/DfcHTqK1/tracesportstars.png" group-title="sports",Trace Sport Stars
https://lightning-tracesport-samsungau.amagi.tv/playlist.m3u8
#EXTINF:-1 tvg-id="SportenFrance.fr" tvg-name="Sport en France" tvg-logo="https://i.imgur.com/1IXQoWq.png" group-title="sports",Sport en France
https://sp1564435593.mytvchain.info/live/sp1564435593/index.m3u8
#EXTINF:-1 tvg-id="EuronewsEnglish.fr" tvg-name="Euronews English" tvg-logo="https://i.imgur.com/8t9mdg9.png" group-title="news",Euronews English
https://a-cdn.klowdtv.com/live3/euronews_720p/playlist.m3u8
#EXTINF:-1 tvg-id="WildSideTV.fr" tvg-name="Wild Side TV" tvg-logo="https://i.postimg.cc/wT0FBpFB/wildsidetv.png" group-title="movies",Wild Side TV
http://cfd-v4-service-channel-stitcher-use1-1.prd.pluto.tv/stitch/hls/channel/60b4d6c806ad2a00073b3108/master.m3u8?appName=web&appVersion=unknown&clientTime=0&deviceDNT=0&deviceId=8e0614c0-1f2c-11ef-86d8-5d587df108c6&deviceMake=Chrome&deviceModel=web&deviceType=web&deviceVersion=unknown&includeExtendedEvents=false&serverSideAds=false&sid=d329ef28-8c5a-4451-bc8a-ab7d7083f320
#EXTINF:-1 tvg-id="TraceLatina.fr" tvg-name="Trace Latina" tvg-logo="https://i.postimg.cc/LXKwHDX3/tracelatina.png" group-title="music",Trace Latina
https://amg01131-tracetv-tracelatina-glewed-vtnk7.amagi.tv/playlist.m3u8
#EXTINF:-1 tvg-id="RTFrance.fr" tvg-name="RT France" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/RT-France-logo.svg/512px-RT-France-logo.svg.png" group-title="news",RT France
https://rt-fra.rttv.com/dvr/rtfrance/playlist.m3u8
#EXTINF:-1 tvg-id="LeFigaroTVIledeFrance.fr" tvg-name="Le Figaro TV Ile-de-France" tvg-logo="https://i.imgur.com/a8RuRUQ.png" group-title="general",Le Figaro TV Ile-de-France
https://figarotv-live.freecaster.com/live/freecaster/figarotv.m3u8
#EXTINF:-1 tvg-id="AfricanewsEnglish.fr" tvg-name="Africanews English" tvg-logo="https://i.imgur.com/5UxU4zc.png" group-title="news",Africanews English
https://d35j504z0x2vu2.cloudfront.net/v1/master/0bc8e8376bd8417a1b6761138aa41c26c7309312/africanews/africanews-en.m3u8
#EXTINF:-1 tvg-id="T18.fr" tvg-name="T18" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Logo_de_la_chaine_T18.svg/langfr-512px-Logo_de_la_chaine_T18.svg.png" group-title="general",T18
https://raw.githubusercontent.com/Paradise-91/ParaTV/main/streams/t18/t18-dm.m3u8
#EXTINF:-1 tvg-id="4Sports.fr" tvg-name="4 Sports" tvg-logo="https://i.ibb.co/RTVXW2gj/Screenshot-2025-05-18-231648.png" group-title="sports",4 Sports
https://pepsi.abntv.live/hls/4spstream.m3u8
#EXTINF:-1 tvg-id="4Kurd.fr" tvg-name="4Kurd" tvg-logo="https://i.imgur.com/xy7W0wD.png" group-title="music",4Kurd
https://4kuhls.persiana.live/hls/stream.m3u8
#EXTINF:-1 tvg-id="BFM2.fr" tvg-name="BFM2" tvg-logo="https://i.postimg.cc/PrbrSsjT/bfm2.png" group-title="news",BFM2
https://d1ib1gsg71oarf.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-scp7wda722jph/BFM2_FR.m3u8
#EXTINF:-1 tvg-id="XilamTV.fr" tvg-name="XilamTV" tvg-logo="https://yt3.googleusercontent.com/ytc/AIdro_k6spR1AVLZ0ISqrFP-Z9JeBMHPpAc9T-pmFlG6_lSkNw=s160-c-k-c0x00ffffff-no-rj" group-title="animation",XilamTV
https://xilam-animation-1-fr.samsung.wurl.tv/playlist.m3u8
#EXTINF:-1 tvg-id="VosgesTV.fr" tvg-name="Vosges TV" tvg-logo="https://i.postimg.cc/6qSJsv8k/vosgestv.png" group-title="",Vosges TV
https://vosgestv.live-kd.com/live/vosgestv/vosgestv/playlist.m3u8
#EXTINF:-1 tvg-id="viaTelePaese.fr" tvg-name="viaTelePaese" tvg-logo="https://i.imgur.com/TLZsAKK.png" group-title="general",viaTelePaese
https://srv.webtvmanager.fr:3970/live/viatelepaeselive.m3u8
#EXTINF:-1 tvg-id="ViaOccitanie.fr" tvg-name="ViaOccitanie" tvg-logo="https://i.postimg.cc/nzDqY8vq/viaoccitanie.png" group-title="general",ViaOccitanie
https://streamer01.myvideoplace.tv/streamer02/hls/MDS_VIA_PAD_301117.m3u8
#EXTINF:-1 tvg-id="ViaMatele.fr" tvg-name="ViaMatele" tvg-logo="https://i.imgur.com/XVCV9rj.png" group-title="",ViaMatele
https://5dd226f8f01e8.streamlock.net/via-matele-live/matelelive_1080/playlist.m3u8
#EXTINF:-1 tvg-id="TVFinance.fr" tvg-name="TV Finance" tvg-logo="https://i.imgur.com/G3qimo4.png" group-title="business",TV Finance
https://strhlslb01.streamakaci.tv/str_tvfinance_tvfinance/str_tvfinance_multi/playlist.m3u8
#EXTINF:-1 tvg-id="TV7Colmar.fr" tvg-name="TV7 Colmar" tvg-logo="https://i.imgur.com/kSdGi43.png" group-title="general",TV7 Colmar
https://tv7.live-kd.com/live/tv7/livestream/playlist.m3u8
#EXTINF:-1 tvg-id="TV5MondeStyle.fr" tvg-name="TV5Monde Style" tvg-logo="https://i.imgur.com/cwC7Q2V.png" group-title="lifestyle",TV5Monde Style
https://ott.tv5monde.com/Content/HLS/Live/channel(style1)/variant.m3u8
#EXTINF:-1 tvg-id="TV5MondePacific.fr" tvg-name="TV5Monde Pacific" tvg-logo="https://i.imgur.com/mfZOYZI.png" group-title="",TV5Monde Pacific
https://ott.tv5monde.com/Content/HLS/Live/channel(pacifique)/variant.m3u8
#EXTINF:-1 tvg-id="TV5MondeInfo.fr" tvg-name="TV5Monde Info" tvg-logo="https://i.postimg.cc/zfSny3Qs/tv5mondeinfo.png" group-title="news",TV5Monde Info
https://ott.tv5monde.com/Content/HLS/Live/channel(info)/variant.m3u8
#EXTINF:-1 tvg-id="TV5MondeAsia.fr" tvg-name="TV5Monde Asia" tvg-logo="https://i.imgur.com/FRsRXRR.png" group-title="",TV5Monde Asia
https://ott.tv5monde.com/Content/HLS/Live/channel(seasie)/variant.m3u8
#EXTINF:-1 tvg-id="TV3V.fr" tvg-name="TV3V" tvg-logo="https://i.ibb.co/X2yd0zL/logo-tv3v.jpg" group-title="general",TV3V
https://tv3v.live-kd.com/live/tv3v/livestream/index.m3u8
#EXTINF:-1 tvg-id="RMCStory.fr" tvg-name="RMC Story" tvg-logo="https://i.postimg.cc/MpjZFqGF/rmcstory.png" group-title="",RMC Story
https://d36bxc1bknkxrk.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-3ewcp19zjaxpt/index.m3u8
#EXTINF:-1 tvg-id="RMCDecouverte.fr" tvg-name="RMC Decouverte" tvg-logo="https://upload.wikimedia.org/wikipedia/fr/thumb/b/b3/RMC_D%C3%A9couverte_logo_2017.svg/langfr-350px-RMC_D%C3%A9couverte_logo_2017.svg.png" group-title="",RMC Decouverte
https://d2mt8for1pddy4.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-6uronj7gzvy4j/index.m3u8
#EXTINF:-1 tvg-id="QwestTV.fr" tvg-name="Qwest TV" tvg-logo="https://i.postimg.cc/R0ryVzLy/qwesttv.png" group-title="music",Qwest TV
https://amg00447-qwesttv-qwestjazz-cineverse-ve12d.amagi.tv/playlist/amg00447-qwesttv-qwestjazz-cineverse/playlist.m3u8
#EXTINF:-1 tvg-id="PersianaTwo.fr" tvg-name="Persiana Two" tvg-logo="https://www.lyngsat.com/logo/tv/pp/persiana-two-fr.png" group-title="general",Persiana Two
https://twohls.persiana.live/hls/stream.m3u8
#EXTINF:-1 tvg-id="PersianaTurkiye.fr" tvg-name="Persiana Turkiye" tvg-logo="https://www.lyngsat.com/logo/tv/pp/persiana-turkiye-fr.png" group-title="entertainment",Persiana Turkiye
https://turkhls.persiana.live/hls/stream.m3u8
#EXTINF:-1 tvg-id="PersianaSports.fr" tvg-name="Persiana Sports" tvg-logo="https://www.lyngsat.com/logo/tv/pp/persiana-sports-fr.png" group-title="sports",Persiana Sports
https://spstr.abntv.live/hls/psstream.m3u8
#EXTINF:-1 tvg-id="PersianaSonnati.fr" tvg-name="Persiana Sonnati" tvg-logo="https://i.postimg.cc/pV0T60P3/persianasonnati.png" group-title="music",Persiana Sonnati
https://sonhls.persiana.live/hls/stream.m3u8
#EXTINF:-1 tvg-id="PersianaScience.fr" tvg-name="Persiana Science" tvg-logo="https://i.postimg.cc/jd3ck5dw/persiana-science512.png" group-title="science",Persiana Science
https://scihls.persiana.live/hls/stream.m3u8
#EXTINF:-1 tvg-id="PersianaRap.fr" tvg-name="Persiana Rap" tvg-logo="https://www.lyngsat.com/logo/tv/pp/persiana-rap-fr.png" group-title="music",Persiana Rap
https://raphls.persiana.live/hls/stream.m3u8
#EXTINF:-1 tvg-id="PersianaNostalgia.fr" tvg-name="Persiana Nostalgia" tvg-logo="https://i.postimg.cc/kG555Svj/persiananostalgia.png" group-title="music;classic",Persiana Nostalgia
https://noshls.persiana.live/hls/stream.m3u8
#EXTINF:-1 tvg-id="PersianaMusic.fr" tvg-name="Persiana Music" tvg-logo="https://i.postimg.cc/FznHkKPh/persianamusic.png" group-title="music",Persiana Music
https://musichls.persiana.live/hls/stream.m3u8
#EXTINF:-1 tvg-id="PersianaLatino.fr" tvg-name="Persiana Latino" tvg-logo="https://www.lyngsat.com/logo/tv/pp/persiana-latino-fr.png" group-title="movies",Persiana Latino
https://latinohls.persiana.live/hls/stream.m3u8
#EXTINF:-1 tvg-id="PersianaKorea.fr" tvg-name="Persiana Korea" tvg-logo="https://i.postimg.cc/JnxnmxZD/persianakorea.png" group-title="movies",Persiana Korea
https://korhls.persiana.live/hls/stream.m3u8
#EXTINF:-1 tvg-id="PersianaJunior.fr" tvg-name="Persiana Junior" tvg-logo="https://i.postimg.cc/tTpTLwZG/persianajunior.png" group-title="kids",Persiana Junior
https://junhls.persiana.live/hls/stream.m3u8
#EXTINF:-1 tvg-id="PersianaIranian.fr" tvg-name="Persiana Iranian" tvg-logo="https://i.postimg.cc/d083Nw09/persianairanian.png" group-title="movies",Persiana Iranian
https://irhls.persiana.live/hls/stream.m3u8
#EXTINF:-1 tvg-id="PersianaHD.fr" tvg-name="Persiana HD" tvg-logo="https://i.postimg.cc/PqGNMPdx/persianahd.png" group-title="movies",Persiana HD
https://euhls.persiana.live/hls/stream.m3u8
#EXTINF:-1 tvg-id="PersianaFamily.fr" tvg-name="Persiana Family" tvg-logo="https://i.postimg.cc/m2DcLvdb/persianafamily.png" group-title="movies",Persiana Family
https://familyhls.persiana.live/hls/stream.m3u8
#EXTINF:-1 tvg-id="PersianaComedy.fr" tvg-name="Persiana Comedy" tvg-logo="https://i.postimg.cc/wxFydqQf/persianacomedy.png" group-title="comedy",Persiana Comedy
https://comedyhls.persiana.live/hls/stream.m3u8
#EXTINF:-1 tvg-id="PersianaCinema.fr" tvg-name="Persiana Cinema" tvg-logo="https://i.postimg.cc/nrVXQgpG/persianacinema.png" group-title="movies",Persiana Cinema
https://cinehls.persiana.live/hls/stream.m3u8
#EXTINF:-1 tvg-id="Persiana1.fr" tvg-name="Persiana 1" tvg-logo="https://i.imgur.com/X1Dv6st.png" group-title="movies",Persiana 1
https://onehls.persiana.live/hls/stream.m3u8
#EXTINF:-1 tvg-id="P2MTV.fr" tvg-name="P2M TV" tvg-logo="https://i.imgur.com/TrecSeG.png" group-title="music",P2M TV
https://vdo2.pro-fhi.net:3207/stream/play.m3u8
#EXTINF:-1 tvg-id="MuseumTVFrench.fr" tvg-name="Museum TV French" tvg-logo="https://i.imgur.com/WbjURLo.png" group-title="culture",Museum TV French
https://rakutenaa-museumtv-fr-rakuten-nilyp.amagi.tv/playlist/rakutenAA-museumtv-fr-rakuten/playlist.m3u8
#EXTINF:-1 tvg-id="Motorsporttv.fr" tvg-name="Motorsport.tv" tvg-logo="https://i.postimg.cc/zG6Ldbtg/motorsporttv.png" group-title="sports",Motorsport.tv
https://25dee28f.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWV1X01vdG9yc3BvcnR0di0xX0hMUw/playlist.m3u8
#EXTINF:-1 tvg-id="MoselleTV.fr" tvg-name="Moselle TV" tvg-logo="https://i.postimg.cc/8km61C52/moselletv.png" group-title="general",Moselle TV
https://live.creacast.com/mirabelletv/smil:mirabelletv.smil/playlist.m3u8
#EXTINF:-1 tvg-id="MDL.fr" tvg-name="MDL" tvg-logo="https://i.imgur.com/REN30bx.png" group-title="",MDL
http://tv.mondeduloisir.fr:1935/tixtv/smil:web.smil/playlist.m3u8
#EXTINF:-1 tvg-id="LittoralFMTV.fr" tvg-name="Littoral FM TV" tvg-logo="https://i.imgur.com/DCZKAQ1.png" group-title="music",Littoral FM TV
https://live.creacast.com/littoralfm-ch1/stream/playlist.m3u8
#EXTINF:-1 tvg-id="LCI.fr" tvg-name="LCI" tvg-logo="https://i.postimg.cc/vBBpCmmF/lci.png" group-title="news",LCI
https://raw.githubusercontent.com/ipstreet312/freeiptv/master/ressources/btv/py/lci1.m3u8
#EXTINF:-1 tvg-id="KTO.fr" tvg-name="KTO" tvg-logo="https://i.postimg.cc/nzbDPX2M/kto.png" group-title="religious",KTO
https://live-kto.akamaized.net/hls/live/2033284/KTO/master.m3u8
#EXTINF:-1 tvg-id="KozoomTV.fr" tvg-name="Kozoom TV" tvg-logo="https://i.imgur.com/M1Ee79b.png" group-title="sports",Kozoom TV
https://streams2.sofast.tv/v1/master/611d79b11b77e2f571934fd80ca1413453772ac7/fdd6f243-f971-4a1a-9510-97ac01d6b37f/manifest.m3u8
#EXTINF:-1 tvg-id="ILTV.fr" tvg-name="ILTV" tvg-logo="https://i.imgur.com/fVhrJHK.png" group-title="",ILTV
https://live.creacast.com/iltv/smil:iltv.smil/playlist.m3u8
#EXTINF:-1 tvg-id="HANDICAPTV.fr" tvg-name="HANDICAP TV" tvg-logo="https://i.imgur.com/vXbAeD0.png" group-title="lifestyle",HANDICAP TV
https://srv.webtvmanager.fr:3697/stream/play.m3u8
#EXTINF:-1 tvg-id="Gulli.fr" tvg-name="Gulli" tvg-logo="https://i.postimg.cc/Gtg1gyRy/gulli.png" group-title="kids",Gulli
https://origin-caf900c010ea8046.live.6cloud.fr/out/v1/c65696b42ca34e97a9b5f54758d6dd50/cmaf/hlsfmp4_short_q2hyb21h_gulli_sd_index.m3u8
#EXTINF:-1 tvg-id="France5.fr" tvg-name="France 5" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/France_5_2018.svg/512px-France_5_2018.svg.png" group-title="general",France 5
http://69.64.57.208/france5/mono.m3u8
#EXTINF:-1 tvg-id="France2.fr" tvg-name="France 2" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/France_2_2018.svg/512px-France_2_2018.svg.png" group-title="general",France 2
http://69.64.57.208/france2/mono.m3u8
#EXTINF:-1 tvg-id="FashionTVUHD.fr" tvg-name="FashionTV UHD" tvg-logo="https://i.postimg.cc/GtwcbrD7/fashiontvuhd.png" group-title="lifestyle",FashionTV UHD
https://fash2043.cloudycdn.services/slive/ftv_ftv_4k_hevc_73d_42080_default_466_hls.smil/playlist.m3u8
#EXTINF:-1 tvg-id="FashionTVPG16.fr" tvg-name="FashionTV PG16" tvg-logo="https://i.imgur.com/GFTAN5Q.png" group-title="lifestyle",FashionTV PG16
https://fash1043.cloudycdn.services/slive/ftv_pg16_adaptive.smil/media.m3u8
#EXTINF:-1 tvg-id="FashionTVParis.fr" tvg-name="FashionTV Paris" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Fashion_TV_logo.svg/512px-Fashion_TV_logo.svg.png" group-title="lifestyle",FashionTV Paris
https://fash1043.cloudycdn.services/slive/ftv_paris_adaptive.smil/playlist.m3u8
#EXTINF:-1 tvg-id="EreTV.fr" tvg-name="Ere TV" tvg-logo="https://i.postimg.cc/02s3xr6R/eretv.png" group-title="religious",Ere TV
https://mn-nl.mncdn.com/awraastv/awraastv_hd.smil/playlist.m3u8
#EXTINF:-1 tvg-id="Equidia.fr" tvg-name="Equidia" tvg-logo="https://i.postimg.cc/6qsP8pYZ/equidia.png" group-title="sports",Equidia
https://raw.githubusercontent.com/Paradise-91/ParaTV/main/streams/equidia/live2.m3u8
#EXTINF:-1 tvg-id="CNews.fr" tvg-name="CNews" tvg-logo="https://i.postimg.cc/RFsnVWdS/cnews.png" group-title="news",CNews
https://raw.githubusercontent.com/LeBazarDeBryan/XTVZ_/main/Stream/Live/CNews.m3u8
#EXTINF:-1 tvg-id="Cherie25.fr" tvg-name="Cherie 25" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Logo_Ch%C3%A9rie_25.svg/512px-Logo_Ch%C3%A9rie_25.svg.png" group-title="general",Cherie 25
https://cherie25.nrjaudio.fm/hls/live/2038375/c25/master.m3u8
#EXTINF:-1 tvg-id="CannesLerinsTV.fr" tvg-name="Cannes Lerins TV" tvg-logo="https://i.imgur.com/atlgnum.png" group-title="general",Cannes Lerins TV
https://vdo2.pro-fhi.net:3628/live/uppodsfqlive.m3u8
#EXTINF:-1 tvg-id="Caillou.fr" tvg-name="Caillou" tvg-logo="https://i.postimg.cc/MKJyFQnR/caillou.png" group-title="",Caillou
https://do7nccdsswstc.cloudfront.net/v1/manifest/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-1aso0bc668saa/a5233c83-f772-4a81-959a-45ec7877ef61/5.m3u8
#EXTINF:-1 tvg-id="BrionnaisTV.fr" tvg-name="Brionnais TV" tvg-logo="https://i.imgur.com/y94bhqX.jpg" group-title="general",Brionnais TV
https://stream2.mandarine.media/brionnaistv/brionnaistv/playlist.m3u8
#EXTINF:-1 tvg-id="BIPTV.fr" tvg-name="BIP TV" tvg-logo="https://i.postimg.cc/Yqtwqv5B/biptv.png" group-title="",BIP TV
https://www.biptv.tv/live/biptvstream.m3u8
#EXTINF:-1 tvg-id="BFMLyon.fr" tvg-name="BFM Lyon" tvg-logo="https://i.postimg.cc/Pq7tCdmz/bfmlyon.png" group-title="news",BFM Lyon
https://live-cdn-bfmtvlyo-euw1.bfmtv.bct.nextradiotv.com/master.m3u8
#EXTINF:-1 tvg-id="AlpedHuezTV.fr" tvg-name="Alpe d'Huez TV" tvg-logo="https://i.imgur.com/090tCQ5.png" group-title="general",Alpe d'Huez TV
https://edge13.vedge.infomaniak.com/livecast/ik:adhtv/manifest.m3u8
#EXTINF:-1 tvg-id="AfricanewsFrench.fr" tvg-name="Africanews French" tvg-logo="https://i.imgur.com/5UxU4zc.png" group-title="news",Africanews French
https://cdn-euronews.akamaized.net/live/eds/africanews-fr/25050/index.m3u8
#EXTINF:-1 tvg-id="ADNTVPlus.fr" tvg-name="ADN TV+" tvg-logo="https://i.imgur.com/HQZQyWt.png" group-title="animation",ADN TV+
https://d3b73b34o7cvkq.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-gz2sgqzp076kf/adn.m3u8
#EXTINF:-1 tvg-id="20MinutesTV.fr" tvg-name="20 Minutes TV" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/20_Minutes_TV_IDF_logo_%282023%29.png/320px-20_Minutes_TV_IDF_logo_%282023%29.png" group-title="general",20 Minutes TV
https://live-20minutestv.digiteka.com/1961167769/index.m3u8
#EXTINF:-1 tvg-id="PersianaTravel.fr" tvg-name="Persiana Travel" tvg-logo="https://i.postimg.cc/RF9L97qj/persiana-Travel.png" group-title="documentary",Persiana Travel
https://mardomhls.wns.live/hls/stream.m3u8
#EXTINF:-1 tvg-id="PersianaMedical.fr" tvg-name="Persiana Medical" tvg-logo="https://i.postimg.cc/9FPhHF94/persiana-medical.jpg" group-title="education",Persiana Medical
https://tfnhls.wns.live/hls/stream.m3u8
#EXTINF:-1 tvg-id="IranNama.fr" tvg-name="Iran Nama" tvg-logo="https://i.postimg.cc/kgZwjW5W/iran-nama.jpg" group-title="",Iran Nama
https://iran613hls.wns.live/hls/stream.m3u8
#EXTINF:-1 tvg-id="4Music.fr" tvg-name="4 Music" tvg-logo="https://i.postimg.cc/W1XctWXT/4music-01.jpg" group-title="music",4 Music
https://itthls.wns.live/hls/stream.m3u8
#EXTINF:-1 tvg-id="4Afghanistan.fr" tvg-name="4 Afghanistan" tvg-logo="https://i.postimg.cc/Pr634RNN/4-Afghanistan.png" group-title="",4 Afghanistan
https://4afghls.wns.live/hls/stream.m3u8
#EXTINF:-1 tvg-id="MonteCarloDigitalTelevision.fr" tvg-name="Monte Carlo Digital Television" tvg-logo="https://i.imgur.com/99h8F1y.jpeg" group-title="lifestyle",Monte Carlo Digital Television
https://fl718492-exthls-p1.flovp.com/fl718492/live/live.m3u8
#EXTINF:-1 tvg-id="Weo.fr" tvg-name="Weo" tvg-logo="https://i.imgur.com/qtpclVj.png" group-title="general",Weo
https://live.digiteka.com/1/WGQ1NnhEN0lzM0NU/dk1EOHhw/hls/live/playlist.m3u8
#EXTINF:-1 tvg-id="W9.fr" tvg-name="W9" tvg-logo="https://i.postimg.cc/HkTGqdns/w9.png" group-title="entertainment",W9
https://viamotionhsi.netplus.ch/live/eds/w9/browser-HLS8/w9.m3u8
#EXTINF:-1 tvg-id="TZiK.fr" tvg-name="TZiK" tvg-logo="https://i.postimg.cc/CMrc4YTf/tzik.png" group-title="music",TZiK
https://54627d4fc5996.streamlock.net/tzik/tzik/chunklist.m3u8
#EXTINF:-1 tvg-id="TVVendee.fr" tvg-name="TV Vendee" tvg-logo="https://i.imgur.com/YW7JKcw.png" group-title="general",TV Vendee
https://raw.githubusercontent.com/azgaresncf/strm2hls/main/streams/TVVendee.m3u8
#EXTINF:-1 tvg-id="TVTarn.fr" tvg-name="TV Tarn" tvg-logo="https://i.imgur.com/MJdY1m3.png" group-title="general",TV Tarn
https://live.creacast.com/albi-tv-ch1/stream/playlist.m3u8
#EXTINF:-1 tvg-id="TVR.fr" tvg-name="TVR" tvg-logo="https://www.tvr.bzh/favicon-1024.png" group-title="",TVR
https://streamtv.cdn.dvmr.fr/TVR/ngrp:tvr.stream_all/master.m3u8
#EXTINF:-1 tvg-id="TV7Bordeaux.fr" tvg-name="TV7 Bordeaux" tvg-logo="https://i.imgur.com/lJdlu2r.png" group-title="",TV7 Bordeaux
https://live.digiteka.com/1/RVNZMmJtUURmd09I/U0dNU0tk/hls/live/playlist.m3u8
#EXTINF:-1 tvg-id="TV78.fr" tvg-name="TV78" tvg-logo="https://i.imgur.com/stzE1Ij.png" group-title="",TV78
https://streamtv.cdn.dvmr.fr/TV78/ngrp:tv78.stream_all/master.m3u8
#EXTINF:-1 tvg-id="TV5MondeFranceBelgiumSwitzerlandMonaco.fr" tvg-name="TV5Monde France Belgium Switzerland Monaco" tvg-logo="https://i.imgur.com/WmRbudc.png" group-title="general",TV5Monde France Belgium Switzerland Monaco
https://ott.tv5monde.com/Content/HLS/Live/channel(fbs)/variant.m3u8
#EXTINF:-1 tvg-id="TV5MondeEurope.fr" tvg-name="TV5Monde Europe" tvg-logo="https://i.postimg.cc/YSw62QdN/tv5mondeeurope.png" group-title="general",TV5Monde Europe
https://ott.tv5monde.com/Content/HLS/Live/channel(europe)/variant.m3u8
#EXTINF:-1 tvg-id="TraceBrazuca.fr" tvg-name="Trace Brazuca" tvg-logo="https://i.imgur.com/DFBocPu.png" group-title="music",Trace Brazuca
https://amg01131-tracetv-amg01131c4-stirr-us-4390.playouts.now.amagi.tv/playlist.m3u8
#EXTINF:-1 tvg-id="TMC.fr" tvg-name="TMC" tvg-logo="https://upload.wikimedia.org/wikipedia/en/thumb/5/54/TMC_logo.svg/512px-TMC_logo.svg.png" group-title="general",TMC
https://viamotionhsi.netplus.ch/live/eds/tmc/browser-HLS8/tmc.m3u8
#EXTINF:-1 tvg-id="TiVi5Monde.fr" tvg-name="TiVi5 Monde" tvg-logo="https://i.postimg.cc/L8kHKJv7/tivi5monde.png" group-title="",TiVi5 Monde
https://ott.tv5monde.com/Content/HLS/Live/channel(tivi5)/variant.m3u8
#EXTINF:-1 tvg-id="TFX.fr" tvg-name="TFX" tvg-logo="https://i.postimg.cc/76k0PJy2/tfx.png" group-title="",TFX
https://viamotionhsi.netplus.ch/live/eds/nt1/browser-HLS8/nt1.m3u8
#EXTINF:-1 tvg-id="TF1SeriesFilms.fr" tvg-name="TF1 Series Films" tvg-logo="https://i.postimg.cc/dVh85KBL/tf1seriesfilms.png" group-title="movies",TF1 Series Films
https://viamotionhsi.netplus.ch/live/eds/hd1/browser-HLS8/hd1.m3u8
#EXTINF:-1 tvg-id="TF1.fr" tvg-name="TF1" tvg-logo="https://i.postimg.cc/02WYGN7T/tf1.png" group-title="entertainment",TF1
https://viamotionhsi.netplus.ch/live/eds/tf1hd/browser-dash/tf1hd.mpd
#EXTINF:-1 tvg-id="Telenantes.fr" tvg-name="Telenantes" tvg-logo="https://i.imgur.com/G1SCqNI.png" group-title="",Telenantes
https://raw.githubusercontent.com/azgaresncf/strm2hls/main/streams/Telenantes.m3u8
#EXTINF:-1 tvg-id="TeleGohelle.fr" tvg-name="TeleGohelle" tvg-logo="https://i.imgur.com/Oa3Pwbf.png" group-title="general",TeleGohelle
https://videas.agglo-lenslievin.fr/index.m3u8
#EXTINF:-1 tvg-id="TebeSud.fr" tvg-name="TebeSud" tvg-logo="https://i.postimg.cc/sX3jnL1Q/tebesud.png" group-title="",TebeSud
https://start-2.direct.live/hls/tebesud.m3u8
#EXTINF:-1 tvg-id="TebeoTV.fr" tvg-name="Tebeo TV" tvg-logo="https://i.imgur.com/WdZWBEd.png" group-title="general",Tebeo TV
https://start-1.direct.live/hls/tebeo.m3u8
#EXTINF:-1 tvg-id="QwestTVJazzBeyond.fr" tvg-name="Qwest TV Jazz & Beyond" tvg-logo="https://i.imgur.com/89yWH5L.png" group-title="music",Qwest TV Jazz & Beyond
https://cdn-ue1-prod.tsv2.amagi.tv/linear/qwestAAAA-qwestjazz-uk-samsungtv/playlist.m3u8
#EXTINF:-1 tvg-id="PuissanceTV.fr" tvg-name="Puissance TV" tvg-logo="https://pbs.twimg.com/profile_images/1274572654016675842/A6v8Qo_X_400x400.jpg" group-title="general",Puissance TV
https://event.vedge.infomaniak.com/livecast/ik:puissancetelevision/manifest.m3u8
#EXTINF:-1 tvg-id="NLMTV.fr" tvg-name="NLM TV" tvg-logo="https://i.postimg.cc/7YbGVvr5/nlmtv.png" group-title="religious",NLM TV
https://ktismaservers.in:3394/stream/play.m3u8
#EXTINF:-1 tvg-id="MyZenTV.fr" tvg-name="MyZen TV" tvg-logo="https://i.postimg.cc/wMp4DBYK/myzentv.png" group-title="relax",MyZen TV
https://cdn-ue1-prod.tsv2.amagi.tv/linear/amg01255-secomcofites-my-myzen-en-plex/playlist.m3u8
#EXTINF:-1 tvg-id="M6.fr" tvg-name="M6" tvg-logo="https://i.postimg.cc/ZRxxPPmJ/m6.png" group-title="entertainment",M6
https://viamotionhsi.netplus.ch/live/eds/m6hd/browser-HLS8/m6hd.m3u8
#EXTINF:-1 tvg-id="LEspritSorcierTV.fr" tvg-name="L'Esprit Sorcier TV" tvg-logo="https://i.imgur.com/zyh8yub.png" group-title="education;documentary",L'Esprit Sorcier TV
https://194270.global.ssl.fastly.net/63b43410861d94a9eee067fb/live_947330308dd911edb85c8181cb9b11a8/index.m3u8
#EXTINF:-1 tvg-id="LCP.fr" tvg-name="LCP" tvg-logo="https://i.imgur.com/k7UImOJ.png" group-title="legislative",LCP
https://viamotionhsi.netplus.ch/live/eds/lcp/browser-HLS8/lcp.m3u8
#EXTINF:-1 tvg-id="GenerationsTV.fr" tvg-name="Generations TV" tvg-logo="https://i.imgur.com/NgBrDMe.png" group-title="",Generations TV
https://event.vedge.infomaniak.com/livecast/ik:generation-tv/manifest.m3u8
#EXTINF:-1 tvg-id="FunRadio.fr" tvg-name="Fun Radio" tvg-logo="https://i.postimg.cc/kMz1ss3y/funradio.png" group-title="music",Fun Radio
https://livevideo.infomaniak.com/streaming/livecast/funradiovisionhd/playlist.m3u8
#EXTINF:-1 tvg-id="Francophonie24.fr" tvg-name="Francophonie24" tvg-logo="https://i.imgur.com/uM1v1sd.png" group-title="documentary",Francophonie24
http://mv2.tvfrancophonie.org/live/Stream1/playlist.m3u8
#EXTINF:-1 tvg-id="France4.fr" tvg-name="France 4" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/France_4_2018.svg/512px-France_4_2018.svg.png" group-title="kids",France 4
https://raw.githubusercontent.com/Paradise-91/ParaTV/main/streams/francetv/france4.m3u8
#EXTINF:-1 tvg-id="France3.fr" tvg-name="France 3" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/7/75/France_3_Rh%C3%B4ne-Alpes_-_Logo_2018.svg" group-title="general",France 3
https://raw.githubusercontent.com/Paradise-91/ParaTV/main/streams/francetv/france3.m3u8
#EXTINF:-1 tvg-id="FashionTVHD.fr" tvg-name="Fashion TV HD" tvg-logo="https://i.imgur.com/GFXsreR.png" group-title="lifestyle",Fashion TV HD
https://68f1accef2154d2195cae87dec183843.mediatailor.us-east-1.amazonaws.com/v1/master/44f73ba4d03e9607dcd9bebdcb8494d86964f1d8/RakutenTV-eu_FashionTV/playlist.m3u8
#EXTINF:-1 tvg-id="EuronewsGerman.fr" tvg-name="Euronews German" tvg-logo="https://i.imgur.com/8t9mdg9.png" group-title="news",Euronews German
http://cfd-v4-service-channel-stitcher-use1-1.prd.pluto.tv/stitch/hls/channel/6639d7d4b18d700008da5316/master.m3u8?appName=web&appVersion=unknown&clientTime=0&deviceDNT=0&deviceId=1b1d8ac5-4b81-11ef-a8ac-e146e4e7be02&deviceMake=Chrome&deviceModel=web&deviceType=web&deviceVersion=unknown&includeExtendedEvents=false&serverSideAds=false&sid=c0d21e0b-3cc9-4c67-81b6-e33e50a7d888
#EXTINF:-1 tvg-id="EuronewsFrench.fr" tvg-name="Euronews French" tvg-logo="https://i.imgur.com/8t9mdg9.png" group-title="news",Euronews French
http://cfd-v4-service-channel-stitcher-use1-1.prd.pluto.tv/stitch/hls/channel/60d35bcaf1ff4a00078af0a6/master.m3u8?appName=web&appVersion=unknown&clientTime=0&deviceDNT=0&deviceId=8e0614c6-1f2c-11ef-86d8-5d587df108c6&deviceMake=Chrome&deviceModel=web&deviceType=web&deviceVersion=unknown&includeExtendedEvents=false&serverSideAds=false&sid=90bc590c-c00a-4ff4-b9e2-ad20ea686992
#EXTINF:-1 tvg-id="DBMTV.fr" tvg-name="DBM TV" tvg-logo="https://i.imgur.com/ab6p2SW.png" group-title="music",DBM TV
https://dbmtv.vedge.infomaniak.com/livecast/dbmtv/playlist.m3u8
#EXTINF:-1 tvg-id="CStar.fr" tvg-name="C Star" tvg-logo="https://i.postimg.cc/xdqXpfYB/cstar.png" group-title="entertainment",C Star
https://viamotionhsi.netplus.ch/live/eds/d17/browser-HLS8/d17.m3u8
#EXTINF:-1 tvg-id="CanalJ.fr" tvg-name="Canal J" tvg-logo="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Canal_J_2019_Logo.png/512px-Canal_J_2019_Logo.png" group-title="kids",Canal J
https://viamotionhsi.netplus.ch/live/eds/canalj/browser-HLS8/canalj.m3u8
#EXTINF:-1 tvg-id="Canal32.fr" tvg-name="Canal 32" tvg-logo="https://i.imgur.com/lAsE6kN.png" group-title="general",Canal 32
https://event.vedge.infomaniak.com/livecast/ik:canal32_4/manifest.m3u8
#EXTINF:-1 tvg-id="BFMVar.fr" tvg-name="BFM Var" tvg-logo="https://i.postimg.cc/Yq7tGnmV/bfmvar.png" group-title="news",BFM Var
https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_TOULONVAR/index.m3u8?end=END&start=LIVE
#EXTINF:-1 tvg-id="BFMTV.fr" tvg-name="BFM TV" tvg-logo="https://i.postimg.cc/VsnYNQ5n/bfmtv.png" group-title="news",BFM TV
https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_TV/index.m3u8?end=END&start=LIVE
#EXTINF:-1 tvg-id="BFMTechCo.fr" tvg-name="BFM Tech & Co" tvg-logo="https://i.imgur.com/FQ0FpXV.png" group-title="science;news",BFM Tech & Co
https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_TECHANDCO/index.m3u8?end=END&start=LIVE
#EXTINF:-1 tvg-id="BFMParisIledeFrance.fr" tvg-name="BFM Paris Ile-de-France" tvg-logo="https://i.imgur.com/WJuJkag.png" group-title="news",BFM Paris Ile-de-France
https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_PARIS/index.m3u8?end=END&start=LIVE
#EXTINF:-1 tvg-id="BFMNormandie.fr" tvg-name="BFM Normandie" tvg-logo="https://i.postimg.cc/zvC52W40/bfmnormandie.png" group-title="news",BFM Normandie
https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_NORMANDIE/index.m3u8?end=END&start=LIVE
#EXTINF:-1 tvg-id="BFMMarseille.fr" tvg-name="BFM Marseille" tvg-logo="https://i.postimg.cc/yx4sTnpD/bfmmarseille.png" group-title="news",BFM Marseille
https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_MARSEILLEPROV/index.m3u8?end=END&start=LIVE
#EXTINF:-1 tvg-id="BFMGrandLittoral.fr" tvg-name="BFM Grand Littoral" tvg-logo="https://i.imgur.com/j7F9MwH.png" group-title="news",BFM Grand Littoral
https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFMGRANDLITTORAL/index.m3u8?end=END&start=LIVE
#EXTINF:-1 tvg-id="BFMGrandLille.fr" tvg-name="BFM Grand Lille" tvg-logo="https://i.imgur.com/HE5xP0r.png" group-title="news",BFM Grand Lille
https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFMGRANDLILLE/index.m3u8?end=END&start=LIVE
#EXTINF:-1 tvg-id="BFMDICIHauteProvence.fr" tvg-name="BFM DICI Haute-Provence" tvg-logo="https://i.imgur.com/bV77l68.png" group-title="news",BFM DICI Haute-Provence
https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_DICI_HAUTEPROVENCE/index.m3u8?end=END&start=LIVE
#EXTINF:-1 tvg-id="BFMDICIAlpesduSud.fr" tvg-name="BFM DICI Alpes du Sud" tvg-logo="https://i.imgur.com/bV77l68.png" group-title="news",BFM DICI Alpes du Sud
https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_DICI_ALPESDUSUD/index.m3u8?end=END&start=LIVE
#EXTINF:-1 tvg-id="BFMCotedAzur.fr" tvg-name="BFM Cote d'Azur" tvg-logo="https://i.postimg.cc/cJCx1v8L/bfmcotedazur.png" group-title="news",BFM Cote d'Azur
https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_NICECOTEDAZUR/index.m3u8?end=END&start=LIVE
#EXTINF:-1 tvg-id="BFMBusiness.fr" tvg-name="BFM Business" tvg-logo="https://i.postimg.cc/7ZmPy3hR/bfmbusiness.png" group-title="business;news",BFM Business
https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_BUSINESS/index.m3u8?end=END&start=LIVE
#EXTINF:-1 tvg-id="BFMAlsace.fr" tvg-name="BFM Alsace" tvg-logo="https://i.postimg.cc/Jz17g6rJ/bfmalsace.png" group-title="general",BFM Alsace
https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_ALSACE/index.m3u8?end=END&start=LIVE
#EXTINF:-1 tvg-id="AssembleeNationale.fr" tvg-name="Assemblee Nationale" tvg-logo="https://i.imgur.com/Eta6gUq.png" group-title="legislative",Assemblee Nationale
http://anorigin.vodalys.com/live/live36/index36_12856975.m3u8?DVR=
#EXTINF:-1 tvg-id="arte.fr" tvg-name="arte" tvg-logo="https://i.imgur.com/ecXMjNl.png" group-title="entertainment",arte
https://artesimulcast.akamaized.net/hls/live/2031003/artelive_fr/index.m3u8
#EXTINF:-1 tvg-id="AntenneReunion.fr" tvg-name="Antenne Reunion" tvg-logo="https://i.imgur.com/EPIMMaB.png" group-title="general",Antenne Reunion
https://live-antenne-reunion.zeop.tv/live/c3eds/antreunihd/hls_fta/antreunihd.m3u8?location=ZEOP01
#EXTINF:-1 tvg-id="Animaux.fr" tvg-name="Animaux" tvg-logo="https://i.postimg.cc/qM1d5kzc/animaux.png" group-title="education",Animaux
https://viamotionhsi.netplus.ch/live/eds/animaux/browser-HLS8/animaux.m3u8
#EXTINF:-1 tvg-id="Africa24Sport.fr" tvg-name="Africa 24 Sport" tvg-logo="https://i.imgur.com/YWIJdai.png" group-title="sports",Africa 24 Sport
https://africa24.vedge.infomaniak.com/livecast/ik:africa24sport/manifest.m3u8
#EXTINF:-1 tvg-id="Africa24.fr" tvg-name="Africa 24" tvg-logo="https://i.postimg.cc/ZY9Y3vnk/africa24.png" group-title="news",Africa 24
https://africa24.vedge.infomaniak.com/livecast/ik:africa24/manifest.m3u8
#EXTINF:-1 tvg-id="AB1.fr" tvg-name="AB1" tvg-logo="https://i.postimg.cc/wj11j4NN/ab1.png" group-title="entertainment",AB1
https://viamotionhsi.netplus.ch/live/eds/ab1/browser-HLS8/ab1.m3u8
#EXTINF:-1 tvg-id="6ter.fr" tvg-name="6ter" tvg-logo="https://i.postimg.cc/c13TrTQV/6ter.png" group-title="entertainment",6ter
https://viamotionhsi.netplus.ch/live/eds/6ter/browser-HLS8/6ter.m3u8
#EXTINF:-1 tvg-id="",100% Docs
https://amg02162-newenconnect-amg02162c2-rakuten-us-1981.playouts.now.amagi.tv/playlist/amg02162-newenconnect-100pour100docs-rakutenus/playlist.m3u8
#EXTINF:-1 tvg-id="",Banijay Mr Bean Animé
https://amg00627-amg00627c31-rakuten-fr-3991.playouts.now.amagi.tv/playlist/amg00627-banijayfast-mrbeanfrcc-rakutenfr/playlist.m3u8
#EXTINF:-1 tvg-id="",Banijay Mr Bean Classic
https://amg00627-amg00627c40-rakuten-uk-5725.playouts.now.amagi.tv/playlist/amg00627-banijayfast-mrbeanpopupcc-rakutenuk/playlist.m3u8
#EXTINF:-1 tvg-id="",BBC Doctor Who France (720p)
https://amg00793-amg00793c18-rakuten-fr-5360.playouts.now.amagi.tv/playlist/amg00793-bbcstudios-drwhofrance-rakutenfr/playlist.m3u8
#EXTINF:-1 tvg-id="",BBC Top Gear France (1080p)
https://amg00793-amg00793c45-rakuten-fr-5539.playouts.now.amagi.tv/playlist.m3u8
#EXTINF:-1 tvg-id="MuseumTVFrench.fr",BelAiR TV (Museum TV Paris)
https://rakutenaa-museumtv-fr-rakuten-nilyp.amagi.tv/playlist/rakutenAA-museumtv-fr-rakuten/playlist.m3u8
#EXTINF:-1 tvg-id="",Beyblade
https://amg01796-amg01796c6-rakuten-fr-5334.playouts.now.amagi.tv/playlist/amg01796-fastmediafast-beybladefr-rakutenfr/playlist.m3u8
#EXTINF:-1 tvg-id="",Bloomberg Television
https://bloomberg-bloombergtv-6-eu.rakuten.wurl.tv/playlist.m3u8
#EXTINF:-1 tvg-id="",Bref Cinéma 100% Court Métrage
https://lagenceducourtmetrage-brefcinema-01-eu.rakuten.wurl.tv/playlist.m3u8
#EXTINF:-1 tvg-id="CGTNFrench.cn@SD",CGTN Français
https://amg01314-cgtn-amg01314c2-rakuten-us-1319.playouts.now.amagi.tv/cgtn-fr-rakuten/playlist.m3u8
#EXTINF:-1 tvg-id="",Drive TV (1080p)
https://amg01796-amg01796c2-rakuten-uk-3887.playouts.now.amagi.tv/playlist.m3u8
#EXTINF:-1 tvg-id="",Enquetes de Choc (1080p)
https://fastmedia-enquetesdechoc-rakuten.amagi.tv/playlist.m3u8
#EXTINF:-1 tvg-id="",Euronews Africanews Français
https://fd455e302ce44beb82997b99d4d215fc.mediatailor.us-east-1.amazonaws.com/v1/master/04fd913bb278d8775298c26fdca9d9841f37601f/RakutenTV-fr_AfricaNews/playlist.m3u8
#EXTINF:-1 tvg-id="",Euronews Français
https://euronews-live-fra-fr.fast.rakuten.tv/v1/master/0547f18649bd788bec7b67b746e47670f558b6b2/production-LiveChannel-6564/bitok/eyJzdGlkIjoiYjA1ZmVmMzAtYjhkZC00Y2E5LThkM2ItMTRkNjE1MjdmYjE0IiwibWt0IjoiZnIiLCJjaCI6NjU2NCwicHRmIjo1fQ==/26032/euronews-fr.m3u8
#EXTINF:-1 tvg-id="FashionTVEurope.fr",FashionTV Europe (1080p)
https://68f1accef2154d2195cae87dec183843.mediatailor.us-east-1.amazonaws.com/v1/master/44f73ba4d03e9607dcd9bebdcb8494d86964f1d8/RakutenTV-eu_FashionTV/playlist.m3u8
#EXTINF:-1 tvg-id="",FIFA+ France (720p)
https://37b4c228.wurl.com/master/f36d25e7e52f1ba8d7e56eb859c636563214f541/UmFrdXRlblRWLWZyX0ZJRkFQbHVzRnJlbmNoX0hMUw/playlist.m3u8
#EXTINF:-1 tvg-id="",FilmRise Binge Watch France (720p)
https://d39g1vxj2ef6in.cloudfront.net/v1/master/3fec3e5cac39a52b2132f9c66c83dae043dc17d4/prod-rakuten-stitched/master.m3u8?ads.xumo_channelId=88883021
#EXTINF:-1 tvg-id="",FilmRise DeGrassi la nouvelle génération
https://d39g1vxj2ef6in.cloudfront.net/v1/master/3fec3e5cac39a52b2132f9c66c83dae043dc17d4/prod-rakuten-stitched/master.m3u8?ads.xumo_channelId=88883113
#EXTINF:-1 tvg-id="",FilmRise Hot Ones (720p)
https://d39g1vxj2ef6in.cloudfront.net/v1/master/3fec3e5cac39a52b2132f9c66c83dae043dc17d4/prod-rakuten-stitched/master.m3u8?ads.xumo_channelId=88883082
#EXTINF:-1 tvg-id="",FilmRise Les Routes du Paradis (720p)
https://d39g1vxj2ef6in.cloudfront.net/v1/master/3fec3e5cac39a52b2132f9c66c83dae043dc17d4/prod-rakuten-stitched/master.m3u8?ads.xumo_channelId=88883083
#EXTINF:-1 tvg-id="",FilmRise Séries France (720p)
https://d39g1vxj2ef6in.cloudfront.net/v1/master/3fec3e5cac39a52b2132f9c66c83dae043dc17d4/prod-rakuten-stitched/master.m3u8?ads.xumo_channelId=88883033
#EXTINF:-1 tvg-id="",FilmRise Z Nation France (720p)
https://d39g1vxj2ef6in.cloudfront.net/v1/master/3fec3e5cac39a52b2132f9c66c83dae043dc17d4/prod-rakuten-stitched/master.m3u8?ads.xumo_channelId=88883103
#EXTINF:-1 tvg-id="",France 24 FAST English
https://amg00106-amg00106c1-rakuten-uk-4654.playouts.now.amagi.tv/playlist/amg00106-france24fast-france24-rakutenuk/playlist.m3u8
#EXTINF:-1 tvg-id="",Generation Sitcoms (1080p)
https://production-fastbpk.content.okast.tv/fa2e8c4385712f9aa35c5b79a2b4ac2d/channels/eec463a6-4364-473b-8d89-555acc5b8fb2/e36e4304-73ff-4f9f-8d38-e748576a1f51/media_.m3u8
#EXTINF:-1 tvg-id="",Grjngo Films de Western (1080p)
https://d46c0ebf9ef94053848fdd7b1f2f6b90.mediatailor.eu-central-1.amazonaws.com/v1/master/81bfcafb76f9c947b24574657a9ce7fe14ad75c0/live-prod/a5fc1b02-5945-11ef-a2df-87241c204d22/0/master.m3u8?country=fr&vendor=rakuten
#EXTINF:-1 tvg-id="",Homicide la chaîne du fait divers
https://rakutenaa-fastmedia-homicide-rakuten-pw6g3.amagi.tv/playlist/rakutenAA-fastmedia-homicide-rakuten/playlist.m3u8
#EXTINF:-1 tvg-id="",INA 70s
https://fast-rakuten.okast.tv/fa2e8c4385712f9af3e719ec904b3543/channels/34d82f76-b51f-4bf5-9b35-769fb5904e79/96f96405-90e7-489a-a1e6-8ede5d2b4933/media_.m3u8
#EXTINF:-1 tvg-id="",INA Ardivision
https://fast-rakuten.okast.tv/fa2e8c4385712f9a3b579747e448699c/channels/34d82f76-b51f-4bf5-9b35-769fb5904e79/a4226699-b685-4f5d-9cb6-2a6cac14c377/media_.m3u8
#EXTINF:-1 tvg-id="",ITV Un Village Français
https://amg00654-itv-amg00654c32-rakuten-fr-6134.playouts.now.amagi.tv/playlist/amg00654-itvstudiosfast-unvillagesfrancais-rakutenfr/playlist.m3u8
#EXTINF:-1 tvg-id="",L'Effet Papillon
https://amg02162-newenconnect-amg02162c1-rakuten-us-1983.playouts.now.amagi.tv/playlist/amg02162-newenconnect-leffetpapillon-rakutenus/playlist.m3u8
#EXTINF:-1 tvg-id="",Le Meilleur d'Arthur
https://amg02393-awpg-amg02393c2-rakuten-uk-2464.playouts.now.amagi.tv/playlist/amg02393-awpg-lemeilleurdarthur-rakutenuk/playlist.m3u8
#EXTINF:-1 tvg-id="",Le Meilleur de la TV Realite (1080p)
https://amg02393-awpg-amg02393c4-rakuten-uk-3886.playouts.now.amagi.tv/playlist/amg02393-awpg-lemeilleurdelatvrealite-rakutenuk/playlist.m3u8
#EXTINF:-1 tvg-id="",Les Anges
https://amg02393-awpg-amg02393c5-rakuten-uk-2463.playouts.now.amagi.tv/playlist/amg02393-awpg-lesanges-rakutenuk/playlist.m3u8
#EXTINF:-1 tvg-id="",Les Secrets de Nos Régions
https://amg02393-awpg-amg02393c6-rakuten-uk-2460.playouts.now.amagi.tv/playlist/amg02393-awpg-lessecretsdenosregions-rakutenuk/playlist.m3u8
#EXTINF:-1 tvg-id="",Les Z'Amours
https://amg02393-awpg-amg02393c3-rakuten-uk-2462.playouts.now.amagi.tv/playlist/amg02393-awpg-leszamours-rakutenuk/playlist.m3u8
#EXTINF:-1 tvg-id="",Motorracing France
https://d46c0ebf9ef94053848fdd7b1f2f6b90.mediatailor.eu-central-1.amazonaws.com/v1/master/81bfcafb76f9c947b24574657a9ce7fe14ad75c0/live-prod/7b971242-c5fe-11ec-967f-401ac48a6867/0/master.m3u8
#EXTINF:-1 tvg-id="",Motorvision.tv (French)
https://d39g1vxj2ef6in.cloudfront.net/v1/master/3fec3e5cac39a52b2132f9c66c83dae043dc17d4/prod-rakuten-stitched/master.m3u8?ads.xumo_channelId=88883047
#EXTINF:-1 tvg-id="",Motus La Chaîne
https://rakutenaa-fastmedia-motuslachaine-rakuten-547u3.amagi.tv/playlist/rakutenAA-fastmedia-motuslachaine-rakuten/playlist.m3u8
#EXTINF:-1 tvg-id="",MyTime Movie Network France (1080p)
https://mytimemoviefrance-rakuten.amagi.tv/playlist.m3u8
#EXTINF:-1 tvg-id="",MyZen Wellbeing TV (French)
https://amg01492-secomsasmediart-myzen-fr-rakuten-spvgz.amagi.tv/hls/amagi_hls_data_rakutenAA-myzen-fr-rakuten/CDN/master.m3u8
#EXTINF:-1 tvg-id="",Nature Time France (1080p)
https://bamusa-naturetime-emea-fra-rakuten.amagi.tv/playlist.m3u8
#EXTINF:-1 tvg-id="",NewsWorld
https://amg01076-lightning-amg01076c5-rakuten-us-1788.playouts.now.amagi.tv/playlist/amg01076-lightning-newsworld-rakutenus/playlist.m3u8
#EXTINF:-1 tvg-id="",Passion Bollywood
https://fast-rakuten.okast.tv/fa2e8c4385712f9a9a653242c406e725/channels/2888294c-5918-42f6-a2bd-91d49b26634c/03bc9e11-13bd-4a07-ba09-0586d910741d/PassionBollywood_FR.m3u8
#EXTINF:-1 tvg-id="PassionNovelas.ci@SD",Passion Novelas
https://fast-rakuten.okast.tv/fa2e8c4385712f9afaf32f805a288b31/channels/2888294c-5918-42f6-a2bd-91d49b26634c/1c6724fa-d5f7-493a-aadb-ee4bd0fee7a8/index.m3u8
#EXTINF:-1 tvg-id="",Qui Veut Gagner Des Millions La Chaîne
https://amg02393-awpg-amg02393c1-rakuten-uk-2461.playouts.now.amagi.tv/playlist/amg02393-awpg-quiveutgagnerdesmillions-rakutenuk/playlist.m3u8
#EXTINF:-1 tvg-id="QwestTV.fr@SD",Qwest TV (1080p)
https://qwestjazz-rakuten.amagi.tv/hls/amagi_hls_data_rakutenAA-qwestjazz-rakuten/CDN/master.m3u8
#EXTINF:-1 tvg-id="",Rakuten TV Alerte Cobra
https://alarm-for-cobra-rakuten-tv-fr.fast.rakuten.tv/v1/master/0547f18649bd788bec7b67b746e47670f558b6b2/production-LiveChannel-6477/master.m3u8
#EXTINF:-1 tvg-id="",Rakuten TV BBC Drama (720p)
https://amg00793-amg00793c42-rakuten-fr-5446.playouts.now.amagi.tv/playlist/amg00793-bbcstudios-bbcdramafrance-rakutenfr/playlist.m3u8
#EXTINF:-1 tvg-id="",Rakuten TV Documentaries France (1080p)
https://eb3687a0cdc54432b90a95543c0a6cbc.mediatailor.eu-west-1.amazonaws.com/v1/master/0547f18649bd788bec7b67b746e47670f558b6b2/production-LiveChannel-6224/master.m3u8
#EXTINF:-1 tvg-id="",Rakuten TV Films Action (720p)
https://01ac9352fbfa4204998783d41f9b1a2e.mediatailor.eu-west-1.amazonaws.com/v1/master/0547f18649bd788bec7b67b746e47670f558b6b2/production-LiveChannel-6068/master.m3u8
#EXTINF:-1 tvg-id="",Rakuten TV Films Comédie (720p)
https://cc9f70371e7144e7acae4de8b5832d7a.mediatailor.eu-west-1.amazonaws.com/v1/master/0547f18649bd788bec7b67b746e47670f558b6b2/production-LiveChannel-6183/master.m3u8
#EXTINF:-1 tvg-id="",Rakuten TV Films Drames (720p)
https://f396f4db84a54f7bb496b2541477b626.mediatailor.eu-west-1.amazonaws.com/v1/master/0547f18649bd788bec7b67b746e47670f558b6b2/production-LiveChannel-6095/master.m3u8
#EXTINF:-1 tvg-id="",Rakuten TV Films Famille
https://b3088e48baab418a9a95dc8110a1b736.mediatailor.eu-west-1.amazonaws.com/v1/master/0547f18649bd788bec7b67b746e47670f558b6b2/production-LiveChannel-6206/master.m3u8
#EXTINF:-1 tvg-id="",Rakuten TV Films Français (720p)
https://499fde1f527c4ce9af8917b3ee7a217a.mediatailor.us-east-1.amazonaws.com/v1/master/44f73ba4d03e9607dcd9bebdcb8494d86964f1d8/RakutenTV-fr_Local/playlist.m3u8
#EXTINF:-1 tvg-id="",Rakuten TV Films Romance (720p)
https://9affb6144c4c4cdca25d58908cb55a64.mediatailor.eu-west-1.amazonaws.com/v1/master/0547f18649bd788bec7b67b746e47670f558b6b2/production-LiveChannel-6195/master.m3u8
#EXTINF:-1 tvg-id="",Rakuten TV Films Thriller (720p)
https://thriller-rakuten-tv-fr.fast.rakuten.tv/v1/master/0547f18649bd788bec7b67b746e47670f558b6b2/production-LiveChannel-6479/master.m3u8
#EXTINF:-1 tvg-id="",Rakuten TV Séries Crime (720p)
https://1ffd245e4d30495e9b006502a155479e.mediatailor.eu-west-1.amazonaws.com/v1/master/0547f18649bd788bec7b67b746e47670f558b6b2/production-LiveChannel-6214/master.m3u8
#EXTINF:-1 tvg-id="",Rakuten TV The Guardian (720p)
https://the-guardian-3d0e32e7-aa40-49e5-b9d9-c433151fa61a-fr.fast.rakuten.tv/v1/master/0547f18649bd788bec7b67b746e47670f558b6b2/production-LiveChannel-6437/master.m3u8
#EXTINF:-1 tvg-id="",Rakuten TV Top Films France (720p)
https://93ed06eba1ef4cf783b66dc6ea7c4f28.mediatailor.eu-west-1.amazonaws.com/v1/master/0547f18649bd788bec7b67b746e47670f558b6b2/production-LiveChannel-5986/master.m3u8
#EXTINF:-1 tvg-id="",Rakuten TV Trailers France (720p)
https://a01cb16df2c946afa72d661622953cad.mediatailor.eu-west-1.amazonaws.com/v1/master/0547f18649bd788bec7b67b746e47670f558b6b2/production-LiveChannel-4546/master.m3u8
#EXTINF:-1 tvg-id="",Rakuten TV Viki Europe (720p)
https://newidco-rakutenviki-2-eu.rakuten.wurl.tv/playlist.m3u8
#EXTINF:-1 tvg-id="ReutersTV.us@SD",Reuters
https://amg00453-reuters-amg00453c1-rakuten-uk-2110.playouts.now.amagi.tv/playlist/amg00453-reuters-reuters-rakutenuk/playlist.m3u8
#EXTINF:-1 tvg-id="",Revry Europe (Frequency backend)
https://03e7e5beea1d42fea576037d67f531eb.mediatailor.us-east-1.amazonaws.com/v1/master/44f73ba4d03e9607dcd9bebdcb8494d86964f1d8/RakutenTV-eu_Revry/playlist.m3u8
#EXTINF:-1 tvg-id="",Revry News Europe (Frequency backend)
https://dce9e10d279f410d87ef5ad1c3740459.mediatailor.us-east-1.amazonaws.com/v1/master/44f73ba4d03e9607dcd9bebdcb8494d86964f1d8/RakutenTV-eu_RevryNews/playlist.m3u8
#EXTINF:-1 tvg-id="",Televisa Telenovela Channel
https://televisa-telenovelas-3-eu.rakuten.wurl.tv/playlist.m3u8
#EXTINF:-1 tvg-id="TraceUrban.fr@SD",Trace Urban (1080p)
https://amg01131-tracetv-amg01131c1-rakuten-us-1081.playouts.now.amagi.tv/playlist/amg01131-tracetvfast-traceurban-rakutenus/playlist.m3u8
#EXTINF:-1 tvg-id="",Travelxp France (720p)
https://travelxp-travelxp-4-fr.rakuten.wurl.tv/playlist.m3u8
#EXTINF:-1 tvg-id="",UniversCiné Le Meilleur du Cinéma (1080p)
https://amg01259-lemeilleurducin-universcine-rakuten-bifrz.amagi.tv/hls/amagi_hls_data_rakutenAA-universcine-rakuten/CDN/master.m3u8
#EXTINF:-1 tvg-id="",Vevo Hip-Hop et RnB
https://amg00056-amg00056c14-rakuten-fr-3244.playouts.now.amagi.tv/playlist/amg00056-vevotvfast-vevohiphopandrbfr-rakutenfr/playlist.m3u8
#EXTINF:-1 tvg-id="VevoPop.us@SD",Vevo Pop
https://amg00056-amg00056c9-rakuten-fr-3243.playouts.now.amagi.tv/playlist/amg00056-vevotvfast-vevopopfr-rakutenfr/playlist.m3u8
#EXTINF:-1 tvg-id="",Vogue Europe
https://d39g1vxj2ef6in.cloudfront.net/v1/master/3fec3e5cac39a52b2132f9c66c83dae043dc17d4/prod-rakuten-stitched/master.m3u8?ads.xumo_channelId=88883060
#EXTINF:-1 tvg-id="",Wasabi la chaîne anime
https://amg01796-amg01796c3-rakuten-uk-2555.playouts.now.amagi.tv/playlist/amg01796-fastmediafast-wasabii-rakutenuk/playlist.m3u8
#EXTINF:-1 tvg-id="XilamTV.fr",XilamTV (1080p)
https://xilam-animation-1-fr.samsung.wurl.tv/playlist.m3u8
#EXTINF:-1 tvg-id="",Y'a Que La Vérité Qui Compte La Chaîne
https://rakutenaa-fastmedia-yaquelaverite-rakuten-81p2x.amagi.tv/playlist/rakutenAA-fastmedia-yaquelaverite-rakuten/playlist.m3u8
#EXTINF:-1 tvg-id="",Zee One
https://87e3eec452134557a82da031f54a1899.mediatailor.us-east-1.amazonaws.com/v1/master/44f73ba4d03e9607dcd9bebdcb8494d86964f1d8/RakutenTV-fr_ZeeMagic/playlist.m3u8
#EXTINF:-1 tvg-id="",Zylo Ciné Nanar
https://zylo-cinenanar-rakuten.amagi.tv/playlist.m3u8
#EXTINF:-1 tvg-id="",Zylo Ciné Western
https://amg00711-zylo-amg00711c8-rakuten-uk-2686.playouts.now.amagi.tv/playlist/amg00711-zylofast-cinewestern-rakutenuk/playlist.m3u8
#EXTINF:-1 tvg-id="",Zylo Emotion' L
https://rakutenaa-zylo-emotional-rakuten-r1zkm.amagi.tv/playlist/rakutenAA-zylo-emotional-rakuten/playlist.m3u8
#EXTINF:-1 tvg-id="",Zylo Fréquence Novelas
https://d20oth1416y9a1.cloudfront.net/playlist/amg00711-zylofast-frequencenovelas-rakutenus/playlist.m3u8
#EXTINF:-1 tvg-id="",Zylo Into Crime (1080p)
https://amg00711-zylo-amg00711c10-rakuten-fr-6731.playouts.now.amagi.tv/playlist.m3u8
#EXTINF:-1 tvg-id="",Zylo ScreamIN
https://rakutenaa-zylo-screamin-rakuten-p11ej.amagi.tv/playlist/rakutenAA-zylo-screamin-rakuten/playlist.m3u8
#EXTINF:-1 tvg-id="TF1.fr" tvg-name="TF1" tvg-logo="01.png" group-title="entertainment",TF1
https://viamotionhsi.netplus.ch/live/eds/tf1hd/browser-dash/tf1hd.mpd
#EXTINF:-1 tvg-id="France2.fr" tvg-name="France 2" tvg-logo="02.png" group-title="general",France 2
https://viamotionhsi.netplus.ch/live/eds/france2hd/browser-dash/france2hd.mpd
#EXTINF:-1 tvg-id="France3.fr" tvg-name="France 3" tvg-logo="03.png" group-title="general",France 3
https://viamotionhsi.netplus.ch/live/eds/france3hd/browser-dash/france3hd.mpd
#EXTINF:-1 tvg-id="France4.fr" tvg-name="France 4" tvg-logo="04.png" group-title="general",France 4
https://viamotionhsi.netplus.ch/live/eds/france4hd/browser-dash/france4hd.mpd
#EXTINF:-1 tvg-id="France5.fr" tvg-name="France 5" tvg-logo="05.png" group-title="general",France 5
https://viamotionhsi.netplus.ch/live/eds/france5hd/browser-dash/france5hd.mpd
#EXTINF:-1 tvg-id="M6.fr" tvg-name="M6" tvg-logo="06.png" group-title="entertainment",M6
https://viamotionhsi.netplus.ch/live/eds/m6hd/browser-dash/m6hd.mpd
#EXTINF:-1 tvg-id="arte.fr" tvg-name="arte" tvg-logo="07.png" group-title="entertainment",arte
https://artesimulcast.akamaized.net/hls/live/2031003/artelive_fr/index.m3u8
#EXTINF:-1 tvg-id="W9.fr" tvg-name="W9" tvg-logo="08.png" group-title="entertainment",W9
https://viamotionhsi.netplus.ch/live/eds/w9/browser-dash/w9.mpd
#EXTINF:-1 tvg-id="TMC.fr" tvg-name="TMC" tvg-logo="09.png" group-title="general",TMC
https://viamotionhsi.netplus.ch/live/eds/tmc/browser-HLS8/tmc.m3u8
#EXTINF:-1 tvg-id="TFX.fr" tvg-name="TFX" tvg-logo="10.png" group-title="general",TFX
https://viamotionhsi.netplus.ch/live/eds/nt1/browser-dash/nt1.mpd
#EXTINF:-1 tvg-id="NRJ12.fr" tvg-name="NRJ 12" tvg-logo="12.png" group-title="general",NRJ 12
https://live.nrj.fr/nrj12_hls
#EXTINF:-1 tvg-id="LCP.fr" tvg-name="LCP" tvg-logo="13.png" group-title="legislative",LCP
https://viamotionhsi.netplus.ch/live/eds/lcp/browser-HLS8/lcp.m3u8
#EXTINF:-1 tvg-id="BFMTV.fr" tvg-name="BFM TV" tvg-logo="15.png" group-title="news",BFM TV
https://ncdn-live-bfm.pfd.sfr.net/shls/LIVE$BFM_TV/index.m3u8?end=END&start=LIVE
#EXTINF:-1 tvg-id="CNews.fr" tvg-name="CNews" tvg-logo="16.png" group-title="news",CNews
https://viamotionhsi.netplus.ch/live/eds/itele/browser-HLS8/itele.m3u8
#EXTINF:-1 tvg-id="CStar.fr" tvg-name="C Star" tvg-logo="17.png" group-title="entertainment",C Star
https://viamotionhsi.netplus.ch/live/eds/d17/browser-HLS8/d17.m3u8
#EXTINF:-1 tvg-id="Gulli.fr" tvg-name="Gulli" tvg-logo="18.png" group-title="kids",Gulli
https://viamotionhsi.netplus.ch/live/eds/gulli/browser-HLS8/gulli.m3u8
#EXTINF:-1 tvg-id="TF1SeriesFilms.fr" tvg-name="TF1 Series Films" tvg-logo="20.png" group-title="movies",TF1 Series Films
https://viamotionhsi.netplus.ch/live/eds/hd1/browser-HLS8/hd1.m3u8
#EXTINF:-1 tvg-id="LEquipe.fr" tvg-name="L'Equipe" tvg-logo="21.png" group-title="sports",L'Equipe
https://dshn8inoshngm.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-gac2i63dmu8b7/LEquipe_FR.m3u8
#EXTINF:-1 tvg-id="6ter.fr" tvg-name="6ter" tvg-logo="22.png" group-title="entertainment",6ter
https://viamotionhsi.netplus.ch/live/eds/6ter/browser-HLS8/6ter.m3u8
#EXTINF:-1 tvg-id="RMCStory.fr" tvg-name="RMC Story" tvg-logo="23.png" group-title="general",RMC Story
https://viamotionhsi.netplus.ch/live/eds/numero23/browser-HLS8/numero23.m3u8
#EXTINF:-1 tvg-id="RMCDecouverte.fr" tvg-name="RMC Decouverte" tvg-logo="24.png" group-title="general",RMC Decouverte
https://viamotionhsi.netplus.ch/live/eds/rmcdecouverte/browser-HLS8/rmcdecouverte.m3u8
#EXTINF:-1 tvg-id="Cherie25.fr" tvg-name="Cherie 25" tvg-logo="25.png" group-title="general",Cherie 25
https://cherie25.nrjaudio.fm/hls/live/2038375/c25/master.m3u8
#EXTINF:-1 tvg-id="LCI.fr" tvg-name="LCI" tvg-logo="26.png" group-title="news",LCI
https://raw.githubusercontent.com/ipstreet312/freeiptv/master/ressources/btv/py/lci1.m3u8
#EXTINF:-1 tvg-id="WildSideTV.fr" tvg-name="Wild Side TV" tvg-logo="66.png" group-title="movies",Wild Side TV
https://versatile-wildsidetv-1-fr.samsung.wurl.tv/playlist.m3u8
#EXTINF:-1 tvg-id="BFM2.fr" tvg-name="BFM2" tvg-logo="72.png" group-title="news",BFM2
https://d1ib1gsg71oarf.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-scp7wda722jph/BFM2_FR.m3u8
#EXTINF:-1 tvg-id="XilamTV.fr" tvg-name="XilamTV" tvg-logo="74.png" group-title="animation",XilamTV
https://xilam-animation-1-fr.samsung.wurl.tv/playlist.m3u8
#EXTINF:-1 tvg-id="viaTelePaese.fr" tvg-name="viaTelePaese" tvg-logo="75.png" group-title="general",viaTelePaese
https://srv.webtvmanager.fr:3970/live/viatelepaeselive.m3u8
#EXTINF:-1 tvg-id="ViaMatele.fr" tvg-name="ViaMatele" tvg-logo="77.png" group-title="general",ViaMatele
https://5dd226f8f01e8.streamlock.net/via-matele-live/matelelive_1080/playlist.m3u8
#EXTINF:-1 tvg-id="CanalJ.fr" tvg-name="Canal J" tvg-logo="78.png" group-title="kids",Canal J
https://viamotionhsi.netplus.ch/live/eds/canalj/browser-HLS8/canalj.m3u8
#EXTINF:-1 tvg-id="Caillou.fr" tvg-name="Caillou" tvg-logo="79.png" group-title="kids",Caillou
https://do7nccdsswstc.cloudfront.net/v1/manifest/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-1aso0bc668saa/a5233c83-f772-4a81-959a-45ec7877ef61/5.m3u8
#EXTINF:-1 tvg-id="ADNTVPlus.fr" tvg-name="ADN TV+" tvg-logo="80.png" group-title="animation",ADN TV+
https://d3b73b34o7cvkq.cloudfront.net/v1/master/3722c60a815c199d9c0ef36c5b73da68a62b09d1/cc-gz2sgqzp076kf/adn.m3u8
#EXTINF:-1 tvg-id="Cine Western" tvg-name="Cine Western" tvg-logo="81.png" group-title="movies",Cine Western
https://amg00711-zylo-amg00711c8-rakuten-uk-2686.playouts.now.amagi.tv/playlist/amg00711-zylofast-cinewestern-rakutenuk/playlist.m3u8
#EXTINF:-1 tvg-id="Rakuten Film Action" tvg-name="Rakuten Film Action" tvg-logo="82.png" group-title="movies",Rakuten Film Action
https://01ac9352fbfa4204998783d41f9b1a2e.mediatailor.eu-west-1.amazonaws.com/v1/master/0547f18649bd788bec7b67b746e47670f558b6b0/production-LiveChannel-6068/master.m3u8
`;

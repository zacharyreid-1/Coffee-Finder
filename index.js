const apiKey = "AIzaSyBCKUY1fKVvwwsfwKtAdhcBnkklEoBKEUY"

function loadGoogleMapsAPI(){
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=initMap`;
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
}

function initMap() {
    const map = new google.maps.Map(document.getElementById("map"), {
        center: {lat: 34.0007, lng: -81.0348},
        zoom: 12,
    });

    new google.maps.Marker({
        position: {lat: 33.9976488, lng: -81.0309485},
        map: map,
        title: "Cool Beans Coffee Co"
    });

    new google.maps.Marker({
        position: {lat: 33.9989257, lng: -81.0173695},
        map: map,
        title: "Drip Coffee"
    });

    new google.maps.Marker({
        position: {lat: 34.0004572, lng: -81.0367665},
        map: map,
        title: "Bitty and Beau's Coffee"
    });
}

window.initMap = initMap;
loadGoogleMapsAPI();
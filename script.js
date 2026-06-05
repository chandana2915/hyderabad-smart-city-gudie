function getLocation(){

    if(navigator.geolocation){

        navigator.geolocation.getCurrentPosition(showPosition);

    }else{

        alert("Geolocation is not supported by this browser.");
    }
}

function showPosition(position){

    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;

    document.getElementById("location").innerHTML =
    "<b>Latitude:</b> " + latitude +
    "<br><b>Longitude:</b> " + longitude;

    document.getElementById("map").innerHTML =
    `<iframe
        width="100%"
        height="500"
        frameborder="0"
        src="https://maps.google.com/maps?q=${latitude},${longitude}&z=15&output=embed">
    </iframe>`;
}
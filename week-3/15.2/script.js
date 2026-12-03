    let aantal = 0;

    function verhoogaantal() {
        aantal++;
        update();
    }

    function verlaagaantal() {
        if (aantal > 0) {
            aantal--;
        }
        update();
    }
    function update() {
        document.getElementById("redbull").innerHTML = aantal;

        if (aantal >= 5) {
            document.getElementById("bericht").innerHTML = "Pauze? Water is ook lekker";
            document.getElementById("redbull").style.color = "red"
            
        }
        else if (aantal >= 3) {
            document.getElementById("bericht").innerHTML = "Dat zijn er best veel…";
            document.getElementById("redbull").style.color = "orange"
        }
        else {
            document.getElementById("bericht").innerHTML = "";
            document.getElementById("redbull").style.color = "#74C365"
        }
    }
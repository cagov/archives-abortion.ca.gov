const fs = require("fs");

module.exports = function() {
  let providers = JSON.parse(
    fs.readFileSync("./src/assets/data/abortionfinder_2024-03-26.json", "utf8")
  );

  let offeringsWeAreConcernedWith = [
    "abortion_telemedicine",
    "abortion_telehealth_pill_visit",
    "telehealth",
    "abortion_telehealth_pill_delivery",
    "medication_abortion_pill",
    "surgical_abortion",
  ];

  var filteredProviders = {"clinics":[]};

  providers.clinics.forEach((p) => {
    if (p.address_2 && p.address_2 != "" && p.address_2.indexOf(" ") < 0) {
      // console.log(p.address_2);
      if (p.address_2.indexOf("#") > -1 && p.address_2.indexOf("&") > -1) {
        p.full_address = p.full_address.replace(
          p.address_2,
          p.address_2.toUpperCase()
        );
      }
    }
    let known_offerings = [];
    p.known_offerings.forEach((o) => {
      if (offeringsWeAreConcernedWith.indexOf(o) > -1) {
        known_offerings.push(o);
      }
    });
    p.known_offerings = known_offerings;
    if (p.lat != null && p.lng != null) {
      var new_rec = {formatted_name:p.formatted_name, 
                    full_address:p.full_address,
                    lat:p.lat, lng:p.lng, 
                    formatted_phone: p.formatted_phone,
                    formatted_url: p.formatted_url,
                    known_offerings:p.known_offerings, 
                    };
      
      filteredProviders.clinics.push(new_rec);
    }
  });

  if (!fs.existsSync('./_site/data')) {
    fs.mkdirSync('./_site/data');
  }
  fs.writeFileSync("./_site/data/abortionfinder.json", JSON.stringify(filteredProviders, null, 2), "utf8");

}


var size = 0;
var placement = 'point';

var style_clairagePublicGlobal_3 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("Numéro"); // ← étiquette

   

    var labelFont = "bold 0px sans-serif";
    var labelFill = "#000000";
    var bufferColor = "#ffffff"; // optionnel mais recommandé
    var bufferWidth = 0;         // améliore la lisibilité
    var textAlign = "left";
    var offsetX = 0.1;
    var offsetY = -15; // ← pour mettre le texte au-dessus du point
    var placement = 'point';

     if (value !== null && resolution < 1) {
    labelText = String(value); // affichage à l'échelle
}

    var style = [ new ol.style.Style({
        image: new ol.style.Circle({
            radius: 4.0 + size,
            displacement: [0, 0],
            stroke: new ol.style.Stroke({
                color: 'rgba(35,35,35,1.0)',
                width: 0.76
            }),
            fill: new ol.style.Fill({
                color: 'rgba(255,233,0,1.0)'
            })
        }),
        text: createTextStyle(
            feature, resolution, labelText, labelFont,
            labelFill, placement, bufferColor, bufferWidth
        )
    })];

    return style;
};
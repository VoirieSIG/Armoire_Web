var size = 0;
var placement = 'point';

var style_clairagePublic_208 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 

    // ✅ champ numéro
    var value = feature.get("Numéro");

    var labelFont = "bold 12px sans-serif";
    var labelFill = "#000000";
    var bufferColor = "#ffffff";
    var bufferWidth = 2;
    var textAlign = "left";
    var offsetX = 0;
    var offsetY = -15;
    var placement = 'point';

    // ✅ affichage selon l'échelle
    if (value !== null && resolution < 0.5) {
        labelText = String(value);
    }

    var style = [ new ol.style.Style({
        image: new ol.style.Circle({
            radius: 6.0 + size,
            displacement: [0, 0],
            stroke: new ol.style.Stroke({
                color: 'rgba(35,35,35,1.0)',
                width: 1.14
            }),
            fill: new ol.style.Fill({
                color: 'rgba(48,228,0,1.0)'
            })
        }),
        text: createTextStyle(
            feature,
            resolution,
            labelText,
            labelFont,
            labelFill,
            placement,
            bufferColor,
            bufferWidth
        )
    })];

    return style;
};
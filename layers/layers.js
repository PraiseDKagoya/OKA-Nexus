var wms_layers = [];

var format_okaCountryBoundary_0 = new ol.format.GeoJSON();
var features_okaCountryBoundary_0 = format_okaCountryBoundary_0.readFeatures(json_okaCountryBoundary_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_okaCountryBoundary_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_okaCountryBoundary_0.addFeatures(features_okaCountryBoundary_0);
var lyr_okaCountryBoundary_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_okaCountryBoundary_0, 
                style: style_okaCountryBoundary_0,
                popuplayertitle: 'oka Country Boundary',
                interactive: true,
                title: '<img src="styles/legend/okaCountryBoundary_0.png" /> oka Country Boundary'
            });

lyr_okaCountryBoundary_0.setVisible(true);
var layersList = [lyr_okaCountryBoundary_0];
lyr_okaCountryBoundary_0.set('fieldAliases', {'ADM0_EN': 'ADM0_EN', 'ADM0_PCODE': 'ADM0_PCODE', 'date': 'date', 'validOn': 'validOn', 'validTo': 'validTo', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_okaCountryBoundary_0.set('fieldImages', {'ADM0_EN': '', 'ADM0_PCODE': '', 'date': '', 'validOn': '', 'validTo': '', 'Shape_Leng': '', 'Shape_Area': '', });
lyr_okaCountryBoundary_0.set('fieldLabels', {'ADM0_EN': 'no label', 'ADM0_PCODE': 'no label', 'date': 'no label', 'validOn': 'no label', 'validTo': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_okaCountryBoundary_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
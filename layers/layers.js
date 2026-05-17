var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Kalaniya_Manager_Bdry_15_05_2026_1 = new ol.format.GeoJSON();
var features_Kalaniya_Manager_Bdry_15_05_2026_1 = format_Kalaniya_Manager_Bdry_15_05_2026_1.readFeatures(json_Kalaniya_Manager_Bdry_15_05_2026_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kalaniya_Manager_Bdry_15_05_2026_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kalaniya_Manager_Bdry_15_05_2026_1.addFeatures(features_Kalaniya_Manager_Bdry_15_05_2026_1);
var lyr_Kalaniya_Manager_Bdry_15_05_2026_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kalaniya_Manager_Bdry_15_05_2026_1, 
                style: style_Kalaniya_Manager_Bdry_15_05_2026_1,
                popuplayertitle: 'Kalaniya_Manager_Bdry_15_05_2026',
                interactive: true,
    title: 'Kalaniya_Manager_Bdry_15_05_2026<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_0.png" />  Biyagama Zone 01<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_1.png" />  Biyagama Zone 02<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_2.png" />  Biyagama Zone 03<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_3.png" />  Biyagama Zone 04<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_4.png" />  Biyagama Zone 05<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_5.png" />  Biyagama Zone 06<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_6.png" /> Ja-Ela Zone 01<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_7.png" /> Ja-Ela Zone 02<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_8.png" /> Ja-Ela Zone 03<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_9.png" /> Ja-Ela Zone 04<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_10.png" /> Kelaniya Zone 01<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_11.png" /> Kelaniya Zone 02<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_12.png" /> Kelaniya Zone 03<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_13.png" /> Kelaniya Zone 04<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_14.png" /> Mahara Zone 01<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_15.png" /> Mahara Zone 02<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_16.png" /> Mahara Zone 03<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_17.png" /> Mahara Zone 04<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_18.png" /> Mahara Zone 05<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_19.png" /> Ragama Zone 01<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_20.png" /> Ragama Zone 02<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_21.png" /> Ragama Zone 03<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_22.png" /> Wattala Zone 01<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_23.png" /> Wattala Zone 02<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_24.png" /> Wattala Zone 03<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_25.png" /> Wattala Zone 04<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_26.png" /> Wattala Zone 05<br />\
    <img src="styles/legend/Kalaniya_Manager_Bdry_15_05_2026_1_27.png" /> <br />' });
var format_Pipe_2 = new ol.format.GeoJSON();
var features_Pipe_2 = format_Pipe_2.readFeatures(json_Pipe_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pipe_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pipe_2.addFeatures(features_Pipe_2);
var lyr_Pipe_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pipe_2, 
                style: style_Pipe_2,
                popuplayertitle: 'Pipe',
                interactive: true,
                title: '<img src="styles/legend/Pipe_2.png" /> Pipe'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Kalaniya_Manager_Bdry_15_05_2026_1.setVisible(true);lyr_Pipe_2.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Kalaniya_Manager_Bdry_15_05_2026_1,lyr_Pipe_2];
lyr_Kalaniya_Manager_Bdry_15_05_2026_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Feeder': 'Feeder', 'DMA': 'DMA', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_Pipe_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'PIPEID': 'Pipe ID', 'ASSETID': 'Asset ID', 'STARTING_UTILITYID': 'Starting Point Utility ID', 'ENDING_UTILITYID': 'Ending Point Utility ID', 'MATERIAL': 'MATERIAL', 'DIAMETER': 'DIAMETER', 'INNERDIAMETER': 'Inner Diameter', 'OUTERDIAMETER': 'Outer Diameter', 'TYPE': 'TYPE', 'STATUS': 'STATUS', 'MAKE': 'MAKE', 'INSTALLATIONYEAR': 'Install Year', 'DATASOURCE': 'Dsource', 'COSTCODE': 'Cost code', 'PROBABILITY_OF_FAILURE': 'POF', 'CONSEQUENCE_OF_FAILURE': 'COF', 'CRITICALITY': 'CRITICALITY', 'ROADNAME': 'Road Name', 'DMA': 'DMA', 'SCHEME': 'SCHEME', 'OIC': 'OIC', 'AREAENGINEER': 'AE', 'MANAGER': 'MANAGER', 'RSC': 'RSC', 'REMARKS': 'REMARKS', 'HYPERLINK': 'HYPERLINK', 'created_user': 'created_user', 'created_date': 'created_date', 'last_edited_user': 'last_edited_user', 'last_edited_date': 'last_edited_date', 'LENGTH': 'LENGTH', 'Shape_Length': 'Shape_Length', 'DMA_Correct': 'DMA_Correct', });
lyr_Kalaniya_Manager_Bdry_15_05_2026_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'Feeder': 'TextEdit', 'DMA': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Pipe_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'PIPEID': 'TextEdit', 'ASSETID': 'TextEdit', 'STARTING_UTILITYID': 'TextEdit', 'ENDING_UTILITYID': 'TextEdit', 'MATERIAL': 'TextEdit', 'DIAMETER': 'Range', 'INNERDIAMETER': 'TextEdit', 'OUTERDIAMETER': 'TextEdit', 'TYPE': 'TextEdit', 'STATUS': 'TextEdit', 'MAKE': 'TextEdit', 'INSTALLATIONYEAR': 'Range', 'DATASOURCE': 'TextEdit', 'COSTCODE': 'TextEdit', 'PROBABILITY_OF_FAILURE': 'Range', 'CONSEQUENCE_OF_FAILURE': 'Range', 'CRITICALITY': 'Range', 'ROADNAME': 'TextEdit', 'DMA': 'TextEdit', 'SCHEME': 'TextEdit', 'OIC': 'TextEdit', 'AREAENGINEER': 'TextEdit', 'MANAGER': 'TextEdit', 'RSC': 'TextEdit', 'REMARKS': 'TextEdit', 'HYPERLINK': 'TextEdit', 'created_user': 'TextEdit', 'created_date': 'DateTime', 'last_edited_user': 'TextEdit', 'last_edited_date': 'DateTime', 'LENGTH': 'TextEdit', 'Shape_Length': 'TextEdit', 'DMA_Correct': 'TextEdit', });
lyr_Kalaniya_Manager_Bdry_15_05_2026_1.set('fieldLabels', {'OBJECTID': 'no label', 'Feeder': 'no label', 'DMA': 'inline label - visible with data', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_Pipe_2.set('fieldLabels', {'OBJECTID': 'no label', 'PIPEID': 'no label', 'ASSETID': 'no label', 'STARTING_UTILITYID': 'no label', 'ENDING_UTILITYID': 'no label', 'MATERIAL': 'no label', 'DIAMETER': 'no label', 'INNERDIAMETER': 'no label', 'OUTERDIAMETER': 'no label', 'TYPE': 'no label', 'STATUS': 'no label', 'MAKE': 'no label', 'INSTALLATIONYEAR': 'no label', 'DATASOURCE': 'no label', 'COSTCODE': 'no label', 'PROBABILITY_OF_FAILURE': 'no label', 'CONSEQUENCE_OF_FAILURE': 'no label', 'CRITICALITY': 'no label', 'ROADNAME': 'no label', 'DMA': 'no label', 'SCHEME': 'no label', 'OIC': 'no label', 'AREAENGINEER': 'no label', 'MANAGER': 'no label', 'RSC': 'no label', 'REMARKS': 'no label', 'HYPERLINK': 'no label', 'created_user': 'no label', 'created_date': 'no label', 'last_edited_user': 'no label', 'last_edited_date': 'no label', 'LENGTH': 'no label', 'Shape_Length': 'no label', 'DMA_Correct': 'no label', });
lyr_Pipe_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
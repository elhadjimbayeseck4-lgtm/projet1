var wms_layers = [];

var format_BD_PNADT_FO_MORPHOPEDOLOGIE_S_0 = new ol.format.GeoJSON();
var features_BD_PNADT_FO_MORPHOPEDOLOGIE_S_0 = format_BD_PNADT_FO_MORPHOPEDOLOGIE_S_0.readFeatures(json_BD_PNADT_FO_MORPHOPEDOLOGIE_S_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BD_PNADT_FO_MORPHOPEDOLOGIE_S_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BD_PNADT_FO_MORPHOPEDOLOGIE_S_0.addFeatures(features_BD_PNADT_FO_MORPHOPEDOLOGIE_S_0);
var lyr_BD_PNADT_FO_MORPHOPEDOLOGIE_S_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BD_PNADT_FO_MORPHOPEDOLOGIE_S_0, 
                style: style_BD_PNADT_FO_MORPHOPEDOLOGIE_S_0,
                popuplayertitle: 'BD_PNADT_FO_MORPHOPEDOLOGIE_S',
                interactive: true,
    title: 'BD_PNADT_FO_MORPHOPEDOLOGIE_S<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_0.png" /> Eau<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_1.png" /> Lithosols et régosols, sur cuirasse démantelée sur grès<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_2.png" /> Lithosols ou sols peu évolués ferrugineux tropicaux sur granite<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_3.png" /> Lithosols suir cuirasse, sols peu évolués d\'apport hydromorphes sur matériau gravillonnaire<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_4.png" /> Lithosols sur cuirasse<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_5.png" /> Lithosols sur cuirasse et régosols sur matériau gravillonnaire<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_6.png" /> Lithosols sur cuirasse et régosols sur matériau gravillonnaire (c: phase cuirassée; g: phase gravillonnaire)<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_7.png" /> Lithosols sur cuirasse et sols bruns subarides<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_8.png" /> Lithosols sur cuirasse et sols peu évolués d\'apport hydromorphes sur granites<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_9.png" /> Lithosols sur cuirasse et sols peu évolués d\'apport hydromorphes sur matériau gravillonnaire (c: phase largement cuirassée, g: phase gravillonnaire)<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_10.png" /> Lithosols sur cuirasse ou sur granite; régosol sur matériau gravillonnaire; sols peu évolués d\'apport ferrugineux tropicuax ou hydromorphes, sur granite; sols ferrugineux tropicaux lessivés sur granite<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_11.png" /> Lithosols sur cuirasse, régosols sur matériau gravillonnaire; sols bruns subarides plus ou moins vertiques; sols vertiques; rendzine<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_12.png" /> Lithosols sur cuirasse; régosols ou sols peu évolués d\'apport hydromorphes, sur matériau gravillonnaire<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_13.png" /> Lithosols sur cuirasse; régosols ou sols peu évolués d\'apport hydromorphes, sur matériau gravillonnaire, sols ferrigineux tropicaux lessivés sur matériau colluvio-alluvial<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_14.png" /> Lithosols sur cuirasse; régosols ou sols peu évolués d\'apport hydromorphes, sur matériau gravillonnaire, sols ferrugineux tropicaux peu profonds, tronqués<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_15.png" /> Lithosols sur cuirasse; régosols sur matériau gravillonnaire, sols ferrigineux tropicaux lessivés sur matériau colluvio-alluvial<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_16.png" /> Lithosols sur cuirasse; régosols sur matériau gravillonnaire; sols ferrugineux tropicaux lessivés sur matériau dérivé des migmatites<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_17.png" /> Lithosols sur cuirasse; sols bruns subarides; sosl ferrugineux tropicaux lessivés<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_18.png" /> Lithosols sur cuirasses et sols peu évolués d\'apport hydromorphes sur arène granitique graveleuse<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_19.png" /> Lithosols sur grès et sols peu évolués d\'apport hydromorphes de profondeur sur matériau dérivé des grès<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_20.png" /> Lithosols sur grès ou sur quartzites<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_21.png" /> Lithosols sur grés; sols peu évolués ferrugineux tropicaux sur matériau dérivé des grés; lithosols sur cuirasse<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_22.png" /> Lithosols sur migmatites; sols peu évolués d\'apport hydromorphe sur arènes graveleuse; régosols sur débris de roches diverses<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_23.png" /> Lithosols sur roches basiques diverses et régosols bruns eutrophes sur débris de roches basiques diverses<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_24.png" /> Lithosols sur roches basiques diverses et sur cuirasse; sol bruns eutrophes divers; régosol bruns eutrophes, vertiques ou sur matériau gravillonnaire; sols vertiques<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_25.png" /> Lithosols sur schistes et sur cuirasse<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_26.png" /> Lithososl sur cuirasse et régosols sur matériau gravillonnaire (c: phase cuirassée; g: phase gravillonnaire)<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_27.png" /> Lithososl sur cuirasse et sols peu évolués d\'apport hydromorphes sur matériau gravillonnaire (c: phase cuirassée; g: phase gravillonnaire)<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_28.png" /> Lithososl sur cuirasse; sols peu évolués d\'apport hydromorphes sur matériau gravillonnaire; sols ferrugineux tropicaux lessivés sur matériau de colmatage<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_29.png" /> phosphate de thies<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_30.png" /> Régosols bruns eutrophes et sols bruns eutrophes, sur matériau d\'altération argileuse de roches basiques variées<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_31.png" /> Régosols ou sols peu évolués d\'apport hydromorphes sur matériau gravillonnaire<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_32.png" /> Régosols plus ou moins hydromorphes sur matériau gravillonnaires; sols ferrugineux tropicaux peu profonds sur matériaux divers; sols bruns subarides<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_33.png" /> Régosols sur  matériau gravillonnaire<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_34.png" /> Régosols sur carapace grèseuse<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_35.png" /> Régosols sur débris de roches basiques diverses et sols vertiques sur matériau argileux gonflant<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_36.png" /> Régosols sur débris de roches diverses<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_37.png" /> Régosols sur matériau gravillonnaire<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_38.png" /> Régosols sur matériau gravillonnaire et lithosol sur cuirasse (s: phase d\'ensablement actuel)<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_39.png" /> Régosols sur matériau gravillonnaire et sols ferrugineux tropicaux sur granites<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_40.png" /> Régosols sur matériau gravillonnaire et sols ferrugineux tropicaux sur matériau gravillonnaire colluvio-alluvial (pentes intensément érodées)<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_41.png" /> Régosols sur matériau gravillonnaire et sols peu évolués d\'apport vertiques sur matériau argileux gonflant<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_42.png" /> Régosols sur matériau gravillonnaire et sur matériau argileux d\'altération<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_43.png" /> Régosols sur matériau gravillonnaire, sols faiblement ferralitiques; lithosols sur cuirasse<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_44.png" /> Régosols sur matériau gravillonnaire, sols ferrugineux tropicaux lessivés; sols faiblement ferralitiques<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_45.png" /> Régosols sur matériau gravillonnaire, sols ferrugineux tropicaux; sols bruns (s: phase d\'ensablement actuel, ss: phase d\'ensablement intense )<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_46.png" /> Régosols sur matériau gravillonnaire; sols ferrugineux tropicaux peu profonds, sols bruns eutrophes tropricaux hydromorphes et intergrades<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_47.png" /> Régososls sur matériau graveleux de recouvrement et sols peu évolués d\'apport hydromorphes sur matériaux divers<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_48.png" /> Rendzine d\'érosion sur roches marno-calcaires<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_49.png" /> Sols brun rouge subaride dégradés et sols ferrugineux tropicaux peu lessivés, sur sable limoneux<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_50.png" /> Sols brun rouge subarides<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_51.png" /> Sols brun rouge subarides et sols peu évolués hydromorphes<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_52.png" /> Sols brun rouge subarides intergrades ferrugineux<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_53.png" /> Sols brun rouge subarides peu évolués dégradés<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_54.png" /> Sols bruns eutrophes tropicaux hydromorphes, sols peu évolués d\'apport hydromorphes<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_55.png" /> Sols bruns eutrophes tropicaux hydromorphes; sols bruns subarides; sols peu évolués d\'apport hydromorphes<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_56.png" /> Sols bruns rouge intergrade subarides ferrugineux<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_57.png" /> Sols bruns subarides et sols ferrugineux tropicaux appauvris (s: phase d\'ensablement actuel)<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_58.png" /> Sols bruns subarides sur matériau argileux et régosols sur matériau gravillonnaire<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_59.png" /> Sols calcimorphes, ou sols brun hydromorphes, sur matériau à lit gravillonnaire<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_60.png" /> Sols d\'éboulis de pentes, colluvium, affleurement<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_61.png" /> Sols faiblement ferralitiques; sol ferrugineux tropicaux, sols peu evolués<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_62.png" /> Sols ferrigineux tropicaux lessivés sur sur matériau dérivé des granites et lithosols sur cuirasse<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_63.png" /> Sols ferrugineux sur matériau gravillonnaire; sols brun rouge subarides tronqués; lithosols sur cuirasse<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_64.png" /> Sols ferrugineux tropicaux  lessivés, sur  matériau colluvio - alluvial, remanié<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_65.png" /> Sols ferrugineux tropicaux divers, peu ou non  lessivés,lessivés hydromorphes et lithosols sur cuirasse ou régosols sur matériau gravillonnaire<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_66.png" /> Sols ferrugineux tropicaux et sols brun rouge intergrades<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_67.png" /> Sols ferrugineux tropicaux faiblement lessivés<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_68.png" /> Sols ferrugineux tropicaux faiblement lessivés sur cuirasse<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_69.png" /> Sols ferrugineux tropicaux faiblement lessivés, bien drainés<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_70.png" /> Sols ferrugineux tropicaux faiblement lessivés, sur matériau complexe<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_71.png" /> Sols ferrugineux tropicaux faiblement lessivés,moins bien drainés<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_72.png" /> Sols ferrugineux tropicaux lessivés<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_73.png" /> Sols ferrugineux tropicaux lessivés plus ou moins remaniés sur matériau dunaire, tronqués, indurés, sols peu évolués<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_74.png" /> Sols ferrugineux tropicaux lessivés sur granites<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_75.png" /> Sols ferrugineux tropicaux lessivés, à concrétions et à taches<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_76.png" /> Sols ferrugineux tropicaux non ou peu lessivés bien drainés et sols brun rouges subarrides intergrades<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_77.png" /> Sols ferrugineux tropicaux non ou peu lessivés moins bien drainés<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_78.png" /> Sols ferrugineux tropicaux non ou peu lessivés plus ou moins bien drainés<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_79.png" /> Sols ferrugineux tropicaux non ou peu lessivés, sur colluvions<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_80.png" /> Sols ferrugineux tropicaux parfois hydromorphes<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_81.png" /> Sols ferrugineux tropicaux peu lessivés et à tendance hydromorphe<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_82.png" /> Sols ferrugineux tropicaux peu lessivés et sols brun rouge intergades<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_83.png" /> Sols ferrugineux tropicaux peu lessivés et sols brun rouge subarides<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_84.png" /> Sols ferrugineux tropicaux peu lessivés et sols intergrades sur matériau gravillonnaire<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_85.png" /> Sols ferrugineux tropicaux peu lessivés, sur matériau sableux<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_86.png" /> Sols ferrugineux tropicaux rouge brun, sur cuirasse à plus d\'un mètre de profondeur<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_87.png" /> Sols ferrugineux tropicaux rouges ou lithosols sur cuirasse à moins d\'un mètre de profondeur<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_88.png" /> Sols halomorphes à alcalis non lessivés ou sols hydromorphes<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_89.png" /> Sols halomorphes salins acicdifiés, avec sols hydromorphes à gley<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_90.png" /> Sols halomorphes salins acidifiés<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_91.png" /> Sols halomorphes salins acidifiés peu acides à  très acides<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_92.png" /> Sols halomorphes salins acidifiés, avec sols peu évolués hydromorphes<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_93.png" /> Sols halomorphes salins acidifiés, avec sols salins très acides<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_94.png" /> sols halomorphes sur matériaux plutôt argileux; sols hydromorphes sur matériau argileux, sols peu évolués d\'apport sur sables exondés<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_95.png" /> Sols hydromorphes<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_96.png" /> Sols hydromorphes à gley salé<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_97.png" /> Sols hydromorphes à gley salé et sols halomorphe salins hydromorphes<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_98.png" /> Sols hydromorphes de profondeur, sur alluvions argilo-sableuses<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_99.png" /> Sols hydromorphes et sols ferrugineux tropicaux hydromorphes<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_100.png" /> Sols hydromorphes et sols ferrugineux tropicaux peu evolués<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_101.png" /> Sols hydromorphes et sols vertiques<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_102.png" /> Sols hydromorphes organiques plus ou moins tourbeux, avec sols halomorphes<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_103.png" /> Sols hydromorphes ou solonetz<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_104.png" /> Sols hydromorphes sur matériau colluvio-alluvial<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_105.png" /> Sols hydromorphes vertiques, sur matériau argileux marno-calcaire, fortement tirsifié<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_106.png" /> Sols hydromorphes vertiques, sur matériau argileux marno-calcaire, plus ou moins tirsifié<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_107.png" /> Sols hydromorphes, sols à gley salés<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_108.png" /> Sols hydromorphes, sols halomorphes et sols peu évolués<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_109.png" /> Sols hydromorphes, sols halomorphes salins acidifiés peu acides<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_110.png" /> Sols hydromorphes, sur matériau alluvial<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_111.png" /> Sols hydromorphes, sur matériau argileux  (s:phase d\'ensablement actuel)<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_112.png" /> Sols hydromorphes, sur matériau divers<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_113.png" /> Sols hydromorphes, sur matériau gravillonnaire (s:phase d\'ensablement actuel)<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_114.png" /> Sols hydromorphes, sur matériau sableux<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_115.png" /> Sols hydromorphes, sur matériau très humifère<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_116.png" /> Sols minéraux bruts d\'apport<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_117.png" /> Sols minéraux bruts ou sols peu évolués  d\'apport<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_118.png" /> sols minéraux bruts ou sols peu évolués  d\'apport hydromorphe<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_119.png" /> Sols peu évolués<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_120.png" /> Sols peu évolués d\'apport<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_121.png" /> Sols peu évolués d\'apport et sols hydromorphes, sur matériau colluvial<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_122.png" /> Sols peu évolués d\'apport hydromorphe<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_123.png" /> Sols peu évolués d\'apport hydromorphe sur matériau gravillonnaire<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_124.png" /> Sols peu évolués d\'apport hydromorphe, avec sols halomorphes<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_125.png" /> Sols peu évolués d\'apport hydromorphes et  sols hydromorphes<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_126.png" /> Sols peu évolués d\'apport hydromorphes ou régosols sur matériau gravillonnaire; lithosols sur cuirasse<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_127.png" /> Sols peu évolués d\'apport hydromorphes ou régosols, sur matériau gravillonnaire; sols ferrugieux tropicaux lessivés sur matériaux de colmatage; lithosols sur cuirasse (c:phase largement cuirassée, g:phase gravillonnaire)<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_128.png" /> Sols peu évolués d\'apport hydromorphes ou sols hydromorphes, sur matériau gravillonnaire<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_129.png" /> Sols peu évolués d\'apport hydromorphes sur arène granitique graveleuse<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_130.png" /> Sols peu évolués d\'apport hydromorphes sur matériau gravillonnaire et sols ferrugineux tropicaux lessivés sur matériau dérivé des grés<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_131.png" /> Sols peu évolués d\'apport hydromorphes,  sols hydromorphes et vertiques<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_132.png" /> Sols peu évolués d\'apport, sols hydromorphes<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_133.png" /> Sols peu évolués et sols minéraux bruts d\'apport<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_134.png" /> Sols peu évolués ferrugineux tropicaux sur granites<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_135.png" /> Sols rubéfiés polyphasés ou sols ferrugineux tropicaux tronqués, remaniés<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_136.png" /> Sols vertiques<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_137.png" /> Sols vertiques avec sols hydromorphes<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_138.png" /> Sols vertiques sur matériau argileux gonflant<br />\
    <img src="styles/legend/BD_PNADT_FO_MORPHOPEDOLOGIE_S_0_139.png" /> Sols vertiques sur matériau argileux gonflant et sosl halomorphes  à alcalis non lessivés<br />' });

lyr_BD_PNADT_FO_MORPHOPEDOLOGIE_S_0.setVisible(true);
var layersList = [lyr_BD_PNADT_FO_MORPHOPEDOLOGIE_S_0];
lyr_BD_PNADT_FO_MORPHOPEDOLOGIE_S_0.set('fieldAliases', {'MSDNOM': 'MSDNOM', 'NOM': 'NOM', 'CODE': 'CODE', 'THEME': 'THEME', 'PAYS': 'PAYS', 'TYPESOL': 'TYPESOL', 'IDUU': 'IDUU', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_BD_PNADT_FO_MORPHOPEDOLOGIE_S_0.set('fieldImages', {'MSDNOM': 'TextEdit', 'NOM': 'TextEdit', 'CODE': 'TextEdit', 'THEME': 'TextEdit', 'PAYS': 'TextEdit', 'TYPESOL': 'TextEdit', 'IDUU': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_BD_PNADT_FO_MORPHOPEDOLOGIE_S_0.set('fieldLabels', {'MSDNOM': 'no label', 'NOM': 'inline label - visible with data', 'CODE': 'no label', 'THEME': 'no label', 'PAYS': 'inline label - visible with data', 'TYPESOL': 'inline label - visible with data', 'IDUU': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_BD_PNADT_FO_MORPHOPEDOLOGIE_S_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
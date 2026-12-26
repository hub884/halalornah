const WORDS = {"safe":["root beer","ginger beer","birch beer","butter ?beer","graham( crackers?| flour)?","beef[- ]?steak tomato(es)?","(chicken|hen) of the woods","sugar alcohols?","polyols?","(cetyl|stearyl|cetearyl|cetostearyl|benzyl|lanolin|behenyl|myristyl|lauryl|oleyl|polyvinyl) alcohols?","(alcohol|gelatine?|pork|meat|beef|lard)[- ]free(?![- ](of|from|range|fed)\\b)","free (of|from) ?:? ?(alcohol|gelatine?|pork|meat|beef|lard)(( ?, ?(alcohol|gelatine?|pork|meat|beef|lard))* ?,? ?(or|and|&) (alcohol|gelatine?|pork|meat|beef|lard))?","non[- ]?alcoholic( beverages?| drinks?| malt beverages?)?","0(\\.0)? ?% alcohol","(no|without|zero|contains no) (added )?(alcohol|gelatine?|pork|lard|meat|beef|enzymes|rennet)(( ?, ?(alcohol|gelatine?|pork|lard|meat|beef|enzymes|rennet))* ?,? ?(or|nor) (alcohol|gelatine?|pork|lard|meat|beef|enzymes|rennet))?","(microbial|vegetable|vegetarian|vegan|non[- ]?animal|plant|fungal|bacterial|plant[- ]based)( derived| based)? (rennet|enzymes?|lipase|coagulants?|coagulating enzymes?)","(rennet|enzymes?|lipase)(?= ?[\\(\\[](from )?(microbial|vegetables?|vegetarian|vegan|non[- ]?animal|plants?|fungal)( (rennet|enzymes?|lipase|sources?|origin|derived|based))* ?([\\)\\],;]|and\\b|or\\b))(?! ?[\\(\\[][^\\)\\]]*(,|/|&| and| or) ?(animals?|calf|kid|lamb|beef|bovine|pork|porcine|pig)\\b)","enzymes? from (microbial|plant|vegetable|fungal|non[- ]?animal) sources?","lactase( enzymes?)?","enzyme[- ]?(modified|treated|hydrolyzed) (soy|soya|soybean|egg|sunflower|wheat|corn|oat|rice|stevia|isoquercitrin|potato|lecithin)( (lecithins?|protein|flour|starch|oil|yolks?|egg yolks?))?","(vegan|vegetarian|veggie|plant[- ]based|plant|meatless|meat[- ]free|imitation|mock|faux|vegetable[- ]based)[- ](bacon|beef|ham|pork|chicken|turkey|duck|lamb|meats?|sausages?|pepperoni|salami|jerky|meatballs?|meatloaf|steaks?|carnitas|briskets?|chorizo|kielbasa|bratwursts?|franks|wieners?|chicharron(es)?|lardons?|gelatine?|gel|broth|stock|hot dogs?|burgers?|patt(y|ies)|nuggets?)( bits| strips| chunks| crumbles| pieces| style)*","(soy|soya|tofu|seitan|jackfruit|pea protein)[-\\x20](bacon|beef|ham|pork|chicken|turkey|duck|lamb|meats?|sausages?|pepperoni|salami|jerky|meatballs?|meatloaf|steaks?|carnitas|briskets?|chorizo|kielbasa|bratwursts?|franks|wieners?|chicharron(es)?|lardons?|gelatine?|hot dogs?|burgers?|patt(y|ies)|nuggets?)( bits| strips| chunks| crumbles| pieces| style)*","(meatless|plant[- ]based|vegan|vegetarian|imitation) (?!(fed|raised|diet|and|or|with|plus|no|in|on|of|from)\\b)[a-z'-]{2,14} (bacon|beef|ham|pork|chicken|turkey|meat|sausage|pepperoni)( bits| strips| chunks| crumbles| pieces)*","(bacon|beef|ham|pork|chicken|turkey|meat|sausage)(?= ?[\\(\\[](plant[- ]based|vegan|vegetarian|meatless|soy[- ]based)\\b(?![- ]fed))(?! ?[\\(\\[][^\\)\\]]*(,|/|&| and| or) ?(beef|pork|chicken|turkey|bacon|ham|meat|lard|animals?)\\b)","meat(less| alternatives?| substitutes?| analogues?| analogs?| replacers?| extenders?)","(coconut|nut|crab|lobster|clam|oyster) meats?","(vegetables?|veggie|mushroom|garlic|onion|seaweed|kelp|kombu|corn|tomato|miso|soybean)( (?!(and|or|beef|chicken|turkey|pork|bacon|ham|bone|meat|veal|lamb|duck|poultry|goat|mutton|ox|oxtail|animal|fish)\\b)\\w+)? (broth|stock)( concentrate| powder| base)?","(root|out of|in) ?stock","(vegetable|vegetable[- ]based|palm|coconut|soybean|soy|canola|cottonseed|partially hydrogenated vegetable|all[- ]vegetable) shortening","(vegetable|plant|vegetable[- ]based|plant[- ]based|palm|coconut|soy)[- ](glycerin|glycerine|glycerol|stearic acid|magnesium stearate|calcium stearate|mono[a-z -]*glycerides|monoglycerides|diglycerides)","(glycerin|glycerine|glycerol|stearic acid|magnesium stearate|calcium stearate|mono[a-z, &-]*glycerides|monoglycerides|diglycerides)(?= ?[\\(\\[](vegetable|plant|from (vegetables?|plants?|palm|soy)|palm|soy|soybean|coconut|kosher vegetable|100% vegetable)\\b)(?! ?[\\(\\[][^\\)\\]]*(,|/|&| and| or) ?(animals?|beef|bovine|pork|porcine|pig|lard|tallow)\\b)","(soy|soya|soybean|sunflower|sunflower seed|canola|rapeseed|corn|vegetable|plant)( \\w+)? lecithins?","lecithins?(?= ?[\\(\\[,]? ?(from |an emulsifier\\) ?\\()?(soy|soya|soybeans?|sunflower|canola|rapeseed|vegetable)\\b)","bourbon vanilla( beans?| powder| flavor)?( specks?)?","(corn|baking|vegetable|coconut|cane) (starch|soda)","bone[- ]?in","boneless","beefeater","animal (crackers?|cookies?)","non[- ]?animal( derived| based| sources?| origin)?","(no|without|not from|free of|free from) animals?( products?| sources?| ingredients?)?","animal[- ]free","(product|produce) of turkey(?! (meat|broth|stock|fat|breasts?|gravy|juices?|skins?|ham|bacon|sausages?|thighs?|legs?|wings?|livers?|necks?)\\b)","(made|produced|grown|packed|packaged|manufactured|processed|harvested) in turkey(?! (meat|broth|stock|fat|breasts?|gravy|juices?|skins?|ham|bacon|sausages?|thighs?|legs?|wings?|livers?|necks?)\\b)","imported from turkey(?! (meat|broth|stock|fat|breasts?|gravy|juices?|skins?|ham|bacon|sausages?|thighs?|legs?|wings?|livers?|necks?)\\b)","origin ?:? ?turkey(?! (meat|broth|stock|fat|breasts?|gravy|juices?|skins?|ham|bacon|sausages?|thighs?|legs?|wings?|livers?|necks?)\\b)","turkey tail","hot dog (buns?|rolls?|relish)","meat tenderi[sz]ers?","poultry seasoning","duck sauce","champagne (mango(es)?|grapes?)","lamb'?s? (lettuce|quarters?)","chicken of the sea","non[- ](pork|beef|meat|gelatine?|alcohol)","(cauliflower|mushroom|portobello|tuna|salmon|swordfish|halibut|fish) steaks?","ginger ale","(mushroom|coconut|jackfruit|salmon|tuna|trout|fish|banana|mango|seitan) jerky","(cod|fish|shark) livers?( oil)?","guinea pigs?","hog ?plums?"],"words":[{"id":"gelatin","word":"Gelatin","level":1,"line":"Made from animal skin and bones. The word alone does not say which animal, or how it was slaughtered.","match":["((hydrolyzed|unflavored|edible|food grade|dried) )*((beef|bovine|pork|porcine|pigs?|swine|cows?|cattle|chicken|poultry|animals?)( ?(and/or|and|or|&|/) ?(beef|bovine|pork|porcine|pigs?|swine|cows?|cattle|chicken|poultry|animals?))* )?gelatine?s?( ?[\\(\\[](from |derived from |made from |source: ?|contains )?(beef|bovine|pork|porcine|pigs?|swine|cows?|cattle|chicken|poultry|animals?)( (skins?|hides?|bones?|sources?|origin|derived|based|gelatine?|collagen))*( ?(,|and/or|and|or|&|/) ?(beef|bovine|pork|porcine|pigs?|swine|cows?|cattle|chicken|poultry|animals?)( (skins?|hides?|bones?|sources?|origin|derived|based|gelatine?|collagen))*)*[\\)\\]])?","(e|ins) ?-?441","gelatinas?","grenetinas?","aspic"],"groups":"gelatin"},{"id":"kosher-gelatin","word":"Kosher gelatin","level":1,"line":"Kosher and halal are not the same thing. The word does not say which animal it is from.","match":["kosher (beef |bovine )?gelatine?","gelatine? ?[\\(\\[]kosher( certified)?( beef| bovine)?( gelatine?)?[\\)\\]]"],"groups":"kosher gelatin"},{"id":"halal-gelatin","word":"Halal gelatin","level":2,"line":"The label calls this gelatin halal. Look for the name of the certifier on the pack.","match":["(halal|zabiha|zabihah) (certified )?(beef |bovine )?gelatine?","(beef |bovine )?gelatine? ?[\\(\\[](halal|zabiha|zabihah)( certified)?( beef| bovine)?( gelatine?)?[\\)\\]]"],"groups":"gelatin"},{"id":"fish-gelatin","word":"Fish gelatin","level":2,"quiet":true,"line":"Gelatin from fish, not from a land animal.","match":["(kosher |halal )?(fish|tilapia|cod|pollock) gelatine?","gelatine? ?[\\(\\[](kosher |halal )?(from |derived from )?(fish|tilapia|cod|pollock)( skins?| gelatine?)?[\\)\\]]"],"groups":"gelatin"},{"id":"collagen","word":"Collagen","level":1,"line":"Comes from animal skin, like gelatin. Often the skin around a sausage or a meat stick.","match":["((hydrolyzed|edible) )*((beef|bovine|pork|porcine|pigs?|swine|cows?|cattle|chicken|poultry|animals?)( ?(and/or|and|or|&|/) ?(beef|bovine|pork|porcine|pigs?|swine|cows?|cattle|chicken|poultry|animals?))* )?(hydrolyzed )?collagen( peptides?| casings?| protein)?( ?[\\(\\[](from |derived from |made from |source: ?|contains )?(beef|bovine|pork|porcine|pigs?|swine|cows?|cattle|chicken|poultry|animals?)( (skins?|hides?|bones?|sources?|origin|derived|based|gelatine?|collagen))*( ?(,|and/or|and|or|&|/) ?(beef|bovine|pork|porcine|pigs?|swine|cows?|cattle|chicken|poultry|animals?)( (skins?|hides?|bones?|sources?|origin|derived|based|gelatine?|collagen))*)*[\\)\\]])?"],"groups":"collagen"},{"id":"animal","word":"Animal, as the source","level":1,"line":"The label says this comes from an animal. It does not say which one, or how it was slaughtered.","match":["(from |of |derived from )?animals?[- ](derived|based|sources?|origin|products?|by-?products?|ingredients?)","(from|of) animals?","animals?(?= ?[\\)\\]])","animals?(?= ?(,|and/or|and|or|&|/) ?(vegetables?|plants?|microbial|fungal|synthetic)\\b)","animals? (glycerine?|glycerol|glycerides|mono[a-z, &-]*glycerides|diglycerides|lecithin|stearates?|stearic acid|proteins?|flavou?rs?|flavou?rings?)"]},{"id":"halal-meat","word":"Halal beef, halal chicken","level":2,"line":"The label calls this meat halal. Look for the name of the certifier on the pack.","match":["(halal|zabiha|zabihah)( certified)? ((ground|dried|cooked|boneless|skinless|hand[- ]cut) )*(beef|chicken|turkey|lamb|veal|goat|meat|duck)( (fat|broth|stock|tallow|breasts?|meat|powder|sausages?|pepperoni|bacon|jerky|collagen))*"]},{"id":"pork","word":"Pork","level":1,"line":"Meat from a pig.","match":["pork( (rinds?|skins?|bell(y|ies)|livers?|loins?|shoulders?|meat|products?|stock|broth|fat|blood|gelatine?))?","(smoked |cured |uncured |deviled |diced )?ham","(smoked |cured |uncured |hardwood smoked )?bacon( bits| pieces| fat| grease)?","prosciutto","pancetta","guanciale","swine","porcine","(wild )?boar","(carne de )?(cerdo|puerco)","porc","hogs?","pigs?","gammon","speck"]},{"id":"poultry-bacon","word":"Turkey bacon, beef bacon, turkey ham","level":1,"line":"Not pork, but still meat. It is halal only when the animal was slaughtered the halal way.","match":["(turkey|beef|chicken|duck|lamb) (bacon|ham|pepperoni|sausages?|salami|pastrami)( bits| pieces)?"]},{"id":"lard","word":"Lard","level":1,"line":"Fat from a pig.","match":["(partially hydrogenated |hydrogenated |refined |deodorized )?lard( and hydrogenated lard)?","pork fat","manteca de (cerdo|puerco)","(pig|hog|swine)('?s)? (fat|lard)"],"groups":"lard"},{"id":"tallow","word":"Tallow, suet, animal fat","level":1,"line":"Fat from an animal. The question is the same as for meat: how was it slaughtered?","match":["(beef |edible beef |mutton |hydrogenated |partially hydrogenated )?tallow","(beef |mutton )?suet","(rendered |hydrogenated |mechanically separated )*(animal|beef|chicken|turkey|duck|lamb|mutton|goose) (fats?|drippings?|grease|skins?)","animal (and/or vegetable |and vegetable |or vegetable )?(shortening|oils?|fats?)","schmaltz"],"groups":"tallow"},{"id":"beef","word":"Beef","level":1,"line":"Halal only when the animal was slaughtered the halal way. A pack with a halal mark says who checked.","match":["(ground |dried |roast |corned |cooked |cured |seasoned |angus |mechanically separated |finely textured |partially defatted cooked )*(beef|veal)( (hearts?|livers?|jerky|extracts?|powder|meat|patt(y|ies)|crumbles|franks?|protein))?","briskets?","oxtails?","steaks?(?! (sauces?|seasonings?|fries|rub|spices?|cut)\\b)","hamburger (meat|patt(y|ies))","rib ?eye","sirloin","prime ribs?","short ?ribs?","filet mignon"]},{"id":"chicken","word":"Chicken, turkey, duck","level":1,"line":"Halal only when the bird was slaughtered the halal way. A pack with a halal mark says who checked.","match":["(white |dark |cooked |ground |dried |dehydrated |powdered |mechanically separated |boneless |skinless |rib meat |seasoned |diced |grilled |roasted )*(chicken|turkey|duck|poultry)( (breasts?|meat|powder|extracts?|thighs?|wings?|tenders|livers?|protein|tenderloins?|skin meat))*( with rib meat)?","(quail|goose)(?! eggs?)","pheasant","squab","foie gras","cornish hens?"]},{"id":"lamb","word":"Lamb, goat, mutton","level":1,"line":"Halal only when the animal was slaughtered the halal way.","match":["(ground )?(lamb|mutton|goat meat|venison|bison)"]},{"id":"deli","word":"Pepperoni, sausage, salami, meat","level":1,"line":"Meat, often from more than one animal. The words in the brackets after it say which.","match":["pepperoni","(italian |smoked |breakfast )?sausages?","salami","chorizo","bologna","mortadella","pastrami","hot dogs?","frankfurters?","(dried |cooked )?meats?( (extracts?|stock|broth|protein|byproducts?|by-products?))?","kielbasas?","bratwursts?","andouille","meatballs?","meatloaf","wieners?","franks","liverwurst","lardons?","chicharron(es)?","crackl(in|ing)s?","carnitas","capicola","capocollo","soppressata","chitterlings","tocino","jamon","jerky","livers?","salame","linguica","longaniza","kn[ao]c?kwursts?","braunschweiger","head ?cheese","scrapple","weiners?","coppa","nduja","tripe","(natural|sheep|animal) casings?","(spare|baby back|back) ?ribs?"]},{"id":"broth","word":"Broth, stock, bone","level":1,"line":"Cooked from meat or bones, unless the label names vegetables.","match":["((beef|chicken|turkey|pork|bone|meat|veal|lamb|duck|poultry) (and |bone )?)*(broth|stock|bouillon|consomme|demi-?glace)( concentrate| powder| base)?","(beef |animal |cow |edible )?bones?( char| phosphate| meal| marrow)?","(e|ins) ?-?542","(beef )?au jus"],"groups":"broth"},{"id":"sea-broth","word":"Fish or shellfish broth","level":2,"line":"Broth from the sea, not from meat. Schools agree on fish and differ on shellfish.","match":["(dried )?(fish|clam|shrimp|seafood|lobster|crab|oyster|anchovy|bonito|dashi|mussel) (broth|stock|bouillon|extract)( powder)?"]},{"id":"meat-flavor","word":"Beef flavor, bacon flavored","level":2,"line":"The label calls this a flavor. It does not say if real meat is in it.","match":["((natural|artificial|artificially|naturally|and|&|smoked?|roast(ed)?|grilled|imitation|type) )*(beef|bacon|ham|pork|chicken|turkey|meat|sausage|pepperoni|brisket)[- ]?((type|style|like|fat type) )?(flavou?r(ed|ing|ings|s)?|seasoning|style|tasting)( ?[\\(\\[](artificial|natural)( and artificial)?( flavou?r(ing|ings|s)?)?[\\)\\]])?"]},{"id":"alcohol","word":"Alcohol","level":1,"line":"Usually there to carry a flavor. Labels almost never say how much stays in the food.","match":["(ethyl |grain |cane |sugarcane |natural |organic |denatured |specially denatured )*alcohols?","ethanol"],"groups":"alcohol"},{"id":"wine","word":"Wine, beer, rum and other drinks","level":1,"line":"A drink with alcohol, used for its taste.","match":["((red|white|cooking|rice|port|sherry|marsala|burgundy|chablis|dry|dessert|fruit|plum) )*wines?( solids| powder| concentrate)?","beers?","(spiced |dark |light |jamaican? )*rum","brandy","cognac","bourbon( whiske?y)?","whiske?y","scotch whisky","vodka","tequila","gin","liqueurs?","sake","mirin","champagne","prosecco","sherry","marsala","stout","lager","malt liquor","amaretto","kahlua","vermouth","triple sec","hard cider","schnapps","limoncello","grappa","soju","absinthe","(merlot|chardonnay|cabernet( sauvignon)?|chianti|pinot (noir|grigio|gris)|sauvignon blanc|riesling|madeira)(?! (vinegars?|grapes?|raisins?|grape seeds?|seeds?|skins?|flour|cake)\\b)","((india )?pale |brown |nut brown |amber |cream )?ale","pils(e)?ners?","(distilled|neutral|grain|grape|neutral grain) spirits?(?! vinegar)","mezcal","cointreau","grand marnier","kirsch(wasser)?","campari","aperol"],"groups":"wine"},{"id":"free-wine","word":"Alcohol-free wine or beer","level":2,"line":"The alcohol was taken out after brewing. A trace can stay.","match":["(non[- ]?alcoholic|alcohol[- ]free|de-?alcoholi[sz]ed|alcohol[- ]removed) (red |white |cooking )?(wines?|beers?|sake|mirin)"]},{"id":"vanilla-extract","word":"Vanilla extract","level":1,"line":"The taste of vanilla beans, pulled out with alcohol.","match":["(pure |natural |organic |madagascar |bourbon |mexican |real |imitation )*vanilla( bean)? extracts?( powder)?"],"groups":"vanilla extract"},{"id":"extracts","word":"Almond, lemon, orange or mint extract","level":2,"line":"Often made with alcohol. The label does not say.","match":["(pure |natural )?(almond|lemon|orange|peppermint|mint|coffee|rum|maple|anise|hazelnut|cinnamon) extracts?"]},{"id":"drink-flavor","word":"Rum flavor, wine flavor","level":2,"line":"The label calls this a flavor. It does not say if alcohol is in it.","match":["((natural|artificial|and|&) )*(rum|bourbon|whiske?y|brandy|wine|beer|champagne|tequila|irish cream|amaretto)[- ](and (raisin|coke|cola|butter|spice|vanilla) )?flavou?r(ed|ing|ings|s)?"]},{"id":"wine-vinegar","word":"Wine vinegar","level":2,"quiet":true,"line":"Vinegar made from wine. Most scholars treat vinegar as fine. Some want to know how it was made.","match":["((red|white|balsamic|aged|rice) )*(wine|sherry|champagne|beer) vinegars?"],"groups":"wine vinegar"},{"id":"soy-sauce","word":"Brewed soy sauce","level":2,"quiet":true,"line":"Brewing makes a little alcohol by itself. Scholars differ on it.","match":["((naturally|traditionally) brewed )?(soy sauce|shoyu|tamari)( powder| solids)?"]},{"id":"cheese-enzymes","word":"Enzymes in cheese","level":1,"line":"They turn milk into cheese. They can come from an animal's stomach, from microbes or from plants, and the label does not say which.","match":["(animal |calf |lamb |kid |beef |traditional )?rennets?","(calf |animal |kid |lamb )?lipase","pepsin","(animal|calf|kid|lamb|beef|pork|porcine|bovine)[- ](derived )?enzymes?","chymosin","(rennet|enzymes?|lipase|pepsin) ?[\\(\\[](from )?(animals?|calf|kid|lamb|beef|pork|porcine|bovine)( sources?| origin| derived)?[\\)\\]]","rennin"],"groups":"enzymes"},{"id":"enzymes","word":"Enzymes in bread and other foods","level":2,"line":"Helpers that change a dough or a syrup. The label does not say where they come from.","match":["enzymes?"],"groups":"enzymes"},{"id":"carmine","word":"Carmine","level":1,"line":"A red color made from insects.","match":["carmines?( colou?r)?","carminic acid","cochineal( extract)?","natural red (no\\.? ?)?#?4","crimson lake","(e|ins) ?-?120"],"groups":"carmine"},{"id":"shellac","word":"Confectioner's glaze","level":1,"line":"A shiny coat made from the resin of an insect, usually called shellac.","match":["shellac( glaze)?","(pharmaceutical |pure food )?(confectioner['’]?s?['’]?|confectionery|confectionary|confectioners|resinous|candy|food|pharmaceutical|beetle) (food |resin )?glaze","lac resin","(e|ins) ?-?904","gum lac"],"groups":"shellac (confectioner's glaze)"},{"id":"cysteine","word":"L-cysteine","level":2,"line":"Softens dough. It can come from feathers, from hair or from a lab. The label does not say.","match":["l ?- ?cysteine( hydrochloride| hcl)?","cysteine( hydrochloride| hcl)?","(e|ins) ?-?920"],"groups":"L-cysteine"},{"id":"glycerides","word":"Mono- and diglycerides","level":2,"quiet":true,"line":"A fat that keeps things mixed. It can come from plants or animals, and the label does not say.","match":["((distilled|acetylated|ethoxylated|hydrogenated) )*mono(glycerides?)? ?[-‐–]? ?(and|&|and/or|, ?|/) ?di ?-?glycerides?( of fatty acids)?","((distilled|acetylated|ethoxylated) )*mono ?-?glycerides?","di ?-?glycerides?","datem","(e|ins) ?-?471","(e|ins) ?-?472[a-f]?"],"groups":"mono- and diglycerides"},{"id":"glycerin","word":"Glycerin","level":2,"quiet":true,"line":"Keeps food soft. It can come from plants or animals, and the label does not say.","match":["glycerine?","glycerol","(e|ins) ?-?422"],"groups":"glycerin"},{"id":"stearate","word":"Stearic acid, magnesium stearate","level":2,"quiet":true,"line":"Keeps tablets and candy from sticking. It can come from plants or animals, and the label does not say.","match":["stearic acid","(magnesium|calcium) stearate"],"groups":"stearic acid"},{"id":"polysorbate","word":"Polysorbate 60, 65, 80","level":2,"quiet":true,"line":"Keeps oil and water mixed. The fat in it can come from plants or animals, and the label does not say.","match":["polysorbates?( ?\\d\\d)?","e ?-?43[2-6]"]},{"id":"lecithin","word":"Lecithin, with no source named","level":2,"quiet":true,"line":"Keeps chocolate smooth. Mostly from soy or sunflower, but this label does not say.","match":["lecithins?"],"groups":"lecithin"},{"id":"shortening","word":"Shortening, with no source named","level":2,"quiet":true,"line":"A solid fat. It can come from plants or animals, and the label does not say.","match":["shortening"],"groups":"animal shortening"},{"id":"flavors","word":"Natural flavors","level":2,"quiet":true,"line":"A mix of flavors. US rules let the maker keep the parts private, so the label cannot settle it.","match":["natural (?:(?!and artificial)\\w+ ){0,3}flavou?r(ing|ings|s)?","natural (and|&|and/or|or) artificial (\\w+ ){0,2}flavou?r(ing|ings|s)?","natural flavou?rs?"],"groups":"natural flavors"}]};
const LETTER = /[0-9A-Za-z\u00c0-\u024f]/;
const FIRST = ['free-wine', 'vanilla-extract'];
const ORDER = ['fish-gelatin', 'kosher-gelatin', 'halal-gelatin', 'halal-meat', 'meat-flavor', 'drink-flavor', 'wine-vinegar',
'extracts', 'poultry-bacon', 'tallow', 'lard', 'sea-broth', 'broth', 'gelatin', 'collagen', 'cheese-enzymes', 'animal'];
function compile(p) {
let out = '', inside = false;
for (let i = 0; i < p.length; i++) {
const c = p[i];
if (c === '\\') { out += c + p[++i]; continue; }
if (c === '[') inside = true;
if (c === ']') inside = false;
if (c !== ' ') { out += c; continue; }
if (inside) out += '\\s';
else if (p[i + 1] === '?') { out += '\\s*'; i++; }
else out += '\\s+';
}
return new RegExp('(?:' + out + ')(?![0-9A-Za-z\\u00c0-\\u024f])', 'gi');
}
let ready = null;
function prepare() {
if (ready) return ready;
const by = {};
for (const w of WORDS.words) by[w.id] = { ...w, res: w.match.map(compile) };
const rest = WORDS.words.map(w => w.id).filter(id => !FIRST.includes(id) && !ORDER.includes(id));
return ready = { by, order: [...FIRST, null, ...ORDER, ...rest], safe: WORDS.safe.map(compile) };
}
const CHEESE = /chees|cheddar|parmes|romano|gouda|mozzarella|provolone|asiago|havarti|\bfeta\b|\bbrie\b|\bcurds?\b|cultured?\s+(?:pasteurized\s+|skim\s+|nonfat\s+|part[- ]skim\s+)*(?:milk|cream)|milk[^()]{0,60}\bcultures?\b/i;
function inCheese(t, at) {
let depth = 0, j = at;
while (j > 0 && at - j < 260) {
const c = t[--j];
if (c === ')' || c === ']') depth++;
else if (c === '(' || c === '[') { if (!depth) return CHEESE.test(t.slice(j, at)) || CHEESE.test(t.slice(Math.max(0, j - 34), j)); depth--; }
}
return CHEESE.test(t.slice(Math.max(0, at - 90), at));
}
const NOTE = /(may\s+(?:also\s+|still\s+)?contain|might\s+contain)|facilit(?:y|ies)|equipment|\b(?:same|shared)\s+(?:production\s+)?(?:lines?|machines?|machinery|kitchens?|plant|fryers?|oil)|in\s+an?\s+(?:plant|factory|bakery|kitchen|building)\s+(?:that|which|where|with)|also\s+(?:process|handle|pack|make|produce)\w*/gi;
const GOES_ON = /(?:[,:&\/([-]|\b(?:and|or|also|that|which|with|in|on|of|an?|the|contains?|process(?:es)?|handles?|uses?|makes?|packs?))\s*$/i;
function noteSpans(t) {
const out = [];
NOTE.lastIndex = 0;
for (let m; (m = NOTE.exec(t));) {
const s = m.index + m[0].length;
let e = s, depth = 0;
for (; e < t.length; e++) {
const c = t[e];
if (c === '(' || c === '[') depth++;
else if ((c === ')' || c === ']') && --depth < 0) break;
else if (/[ic]/i.test(c) && !LETTER.test(t[e - 1]) && /^(?:ingredients?|contains)\s*:/i.test(t.slice(e, e + 16))) break; // the next statement begins
else if (c === ';' || (c === '.' && !(/\d/.test(t[e - 1]) && /\d/.test(t[e + 1] || '')))) break;
else if (c === '\n') { // a printed line can end in the middle of the sentence
const next = t.slice(e + 1, e + 40);
if (/^\s*(?:ingredients?|contains?|made (?:of|with|from))\b/i.test(next) || !(GOES_ON.test(t.slice(Math.max(0, e - 14), e)) || /^\s*(?:and\b|or\b|,|&)/i.test(next))) break;
}
}
const before = t.slice(0, m.index), open = (before.match(/[([]/g) || []).length > (before.match(/[)\]]/g) || []).length;
out.push({ s, e, may: !!m[1], part: open || /^\s*:?\s*(?:one|any|some)\b[^.;]{0,16}\bof\b/i.test(t.slice(s, s + 40)) });
}
return out;
}
function bracket(t, at) {
const m = /^\s*[([]/.exec(t.slice(at, at + 8));
if (!m) return '';
let depth = 0, j = at + m[0].length;
const s = j;
for (; j < t.length; j++) {
if (t[j] === '(' || t[j] === '[') depth++;
else if ((t[j] === ')' || t[j] === ']') && --depth < 0) break;
}
return t.slice(s, j);
}
const PIG = /\b(?:pork|porcine|pigs?|swine)\b/i, COW = /\b(?:beef|bovine|cows?|cattle|calf)\b/i, BIRD = /\b(?:chicken|poultry)\b/i, FISH = /\b(?:fish|tilapia|cod|pollock)\b/i;
function named(f, line) {
if (/gelatin$|^collagen$/.test(f.id)) {
const pig = PIG.test(f.text), cow = COW.test(f.text), kosher = f.id === 'kosher-gelatin' ? ' Kosher and halal are not the same thing.' : '';
if (pig) return cow || BIRD.test(f.text) ? 'From a pig or another animal.' : 'From a pig.';
if (cow) return `From a cow.${kosher || ' The label does not say how it was slaughtered.'}`;
if (BIRD.test(f.text)) return 'From chicken. The label does not say how it was slaughtered.';
if (FISH.test(f.text)) return 'From fish.';
}
if (f.id === 'cheese-enzymes') {
if (PIG.test(f.text)) return 'From a pig, the label says.';
if (/\b(?:animals?|calf|kid|lamb|beef|bovine)\b/i.test(f.text)) return 'They turn milk into cheese. The label says these come from an animal.';
}
return line;
}
function scanText(t) {
const { by, order, safe } = prepare(), taken = [], found = [];
const free = (s, e) => !taken.some(x => s < x[1] && e > x[0]);
const run = (re, keep) => {
re.lastIndex = 0;
for (let m; (m = re.exec(t));) {
const s = m.index, e = s + m[0].length;
if (e === s) { re.lastIndex++; continue; }
if ((s && LETTER.test(t[s - 1])) || !free(s, e) || (/[.,]/.test(t[s - 1] || '') && /\d/.test(t[s]) && /\d/.test(t[s - 2] || ''))) { re.lastIndex = s + 1; continue; } // 5.0% is not 0%
taken.push([s, e]);
if (keep) found.push({ s, e, id: keep });
}
};
for (const id of order) {
if (id === null) safe.forEach(re => run(re));
else by[id].res.forEach(re => run(re, id));
}
const spans = noteSpans(t);
return found.filter(f => {
if (f.id === 'enzymes' && inCheese(t, f.s)) f.id = 'cheese-enzymes';
if (f.id === 'shortening' && /\b(?:oils?|vegetables?|palm|soy|soybean|canola|cottonseed|lard|tallow|fats?|animals?)\b/i.test(bracket(t, f.e).replace(/\bcontains?\b[^,;]*/gi, ''))) return false; // the bracket says what it is made of
const w = by[f.id], note = spans.filter(x => f.s >= x.s && f.s < x.e).pop();
f.text = t.slice(f.s, f.e);
f.level = w.level; f.quiet = !!w.quiet; f.word = w.word; f.line = named(f, w.line);
if (note) {
f.level = 2; f.quiet = !note.may; f.factory = true;
f.line = note.may ? note.part ? 'The label says this may be in it.' : 'The label says it may contain this. It is not listed as an ingredient.' : 'Named in a note about the factory or the machines, not as an ingredient.';
}
return true;
});
}
const HIDDEN = /[\u00ad\u200b\u200c\u200d\u2060\ufeff]/; // signs nobody sees, copied along from a web page
const base = c => { const x = c.normalize('NFD')[0]; return x.length === 1 ? x : c; }; // g\u00e9latine reads like gelatine; one letter stays one letter
function findWords(text) {
text = String(text || '');
const plain = text.replace(/[\u2018\u2019]/g, "'").replace(/[\u2010\u2011\u2012\u2013\u2014\u2212]/g, '-').replace(/[\u00a0\u202f]/g, ' ').replace(/[\u00c0-\u024f]/g, base);
const found = scanText(plain);
if (/[A-Za-z]-\s*\n\s*[A-Za-z]/.test(plain) || HIDDEN.test(plain)) {
let joined = ''; const map = [];
for (let i = 0; i < plain.length; i++) {
const m = HIDDEN.test(plain[i]) ? [plain[i]] : /^-\s*\n\s*(?=[A-Za-z])/.exec(plain.slice(i, i + 40));
if (m && (i || HIDDEN.test(plain[i]))) { i += m[0].length - 1; continue; }
map.push(i); joined += plain[i];
}
for (const f of scanText(joined)) {
const s = map[f.s], e = map[f.e - 1] + 1;
if (!found.some(x => s < x.e && e > x.s)) found.push({ ...f, s, e });
}
}
found.sort((a, b) => a.s - b.s);
for (const f of found) f.text = text.slice(f.s, f.e);
return found;
}
function explain(found) {
const seen = new Map();
for (const f of found) {
const k = f.id + (f.factory ? '!' : '');
if (!seen.has(k)) seen.set(k, f);
}
const rank = f => (f.level === 1 ? 0 : f.quiet ? 2 : 1);
return [...seen.values()].sort((a, b) => rank(a) - rank(b) || a.s - b.s);
}
const wordCount = WORDS.words.length;
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ESC[c]);
function markUp(text, found) {
let out = '', at = 0;
for (const f of found) {
out += esc(text.slice(at, f.s)) + (f.level === 1 ? '<mark>' : '<mark class="look">') + esc(text.slice(f.s, f.e)) + '</mark>';
at = f.e;
}
return out + esc(text.slice(at));
}
const plain = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
.replace(/&/g, ' and ').replace(/\bn['\u2019]? /g, 'and ').replace(/['\u2019.]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
function distance(a, b, max) {
if (Math.abs(a.length - b.length) > max) return max + 1;
let p2 = [], p = Array.from({ length: b.length + 1 }, (_, i) => i);
for (let i = 1; i <= a.length; i++) {
const c = [i]; let low = i;
for (let j = 1; j <= b.length; j++) {
const cost = a[i - 1] === b[j - 1] ? 0 : 1;
let v = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + cost);
if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1);
c[j] = v; if (v < low) low = v;
}
if (low > max) return max + 1;
p2 = p; p = c;
}
return p[b.length];
}
const forms = w => [...new Set([w, w.replace(/s$/, ''), w.replace(/es$/, ''), w.replace(/ies$/, 'y')])].filter(x => x === w || x.length > 2);
const same = (a, b) => { if (a === b) return true; const f = forms(b); return forms(a).some(x => f.includes(x)); };
const KIND = new Set(`ale american apple assorted bacon ball bar base based bbq bean bear beef beer berry biscuit black blue boneless bread brown brownie buffalo burger butter cajun cake candy cane caramel
cereal cheddar cheese cherry chewy chicken chili chip chocolate christmas chunk chunky cider cinnamon cocoa coconut coffee cola cookie cool corn cracker cream creamy creme crispy crunchy crust cube cup cupcake
dark dessert diet dinner dip donut dough doughnut drink dry egg energy extract extreme fish flamin flaming flavor flavored float frappe free freeze french fresh fried fries frost frosted frosting frozen fruit fruity fudge
gelatin ginger ginseng glacier glazed grape green guacamole gum gummi gummy ham hard hazelnut honey hot ice icing instant jalapeno jam jelly jerky juice juicy ketchup kettle kombucha korean lemon lemonade lime limon lollipop
mac macaroni malt malted mango marinade marshmallow marshmellow mayo meat milk mini mint mix mixed mocha mustard nacho neapolitan noodle nugget nut oat oatmeal onion orange original pancake pasta patties pbj peach peanut peelable
pepperoni peppermint pickle pie piece pineapple pistachio pizza plain plant popcorn popsicle pork potato pouch powder pretzel protein pudding puff pumpkin punch pure queso ramen raspberry raw red refrigerated regular rice ring
roasted roll salad salt salted salty sandwich sauce sausage sea seasoning shake shell simply slice slush smoked smokehouse smoothie snack snake soda soup sour soy sparkling speculoos spicy spread steak stick straw strawberry sugar sweet
syrup tangy tea teriyaki toast tomato tortilla treat truffle tube turkey twist vanilla vegan veggie waffle water watermelon white wing worm wrapped yellow yogurt zero and with no`.split(/\s+/).flatMap(forms));
const OTHER = new Set(['whopper', 'simply', 'breyers', 'gatorade zero', 'haagen dazs', 'motts']); // the whole name of something else: that burger is not our candy, Whoppers, that juice is not Simply Cheetos. Or a brand with dozens of flavors, and we have read one
const kind = w => w.every(x => /^\d+$/.test(x) || forms(x).some(y => KIND.has(y)));
function makeSearch(index) {
const items = index.products.map(([slug, name, brand, answer, shelf, nicks, pic, bars, marks]) => {
const codes = bars.map(c => c.slice(0, 13)), loose = bars.filter(c => c[13]).map(c => c.slice(0, 13)); // ? = nobody compared that pack yet
const n = plain(name), b = plain(brand), k = nicks.map(plain), called = nicks.filter(x => x[0] === '=').map(plain); // = : in everyday speech this is its name (hot cheetos)
const tokens = [...new Set([...n.split(' '), ...b.split(' '), ...k.join(' ').split(' ')])].filter(Boolean);
return { slug, name, brand, answer, shelf, pic, codes, loose, marks: marks.map ? marks : [], say: marks.map ? '' : marks, n, b, k, called, tokens, own: [...new Set([...n.split(' '), ...b.split(' ')])], many: tokens.map(forms), tight: [n, ...k].map(s => s.replace(/ /g, '')),
starts: [n, ...k].flatMap(s => s.split(' ').map((_, i, a) => a.slice(i).join(''))) }; // the name without spaces, from each of its words on
});
const FILL = new Set('is are the a an it do does can could i you we muslims muslim eat drink have halal haram nah or not ok okay safe for to in of my this'.split(' '));
const ask = query => {
const all = plain(query).split(' ').filter(Boolean), w = all.filter((x, i) => !FILL.has(x) || (i === all.length - 1 && all.length === 1));
return w.length ? w : all;
};
const CLEAN = 5.5; // a word matched without a typo; exactly this: ours is only the start of the typed one (gold, goldfish)
const typos = len => (len < 4 ? 0 : len < 7 ? 1 : 2);
function wordScore(q, it, last, taken = []) {
let best = 0;
const mine = forms(q);
for (const [i, t] of it.tokens.entries()) {
let s = 0;
if (t === q) s = 10;
else if (t.startsWith(q)) s = last || q.length > 2 ? 9 - Math.min(3, (t.length - q.length) / 4) : 0;
else if (it.many[i].some(x => mine.includes(x))) s = 8.5;
else if (taken.includes(t)) s = 0; // juicy juice: juicy is there, juice is not
else if (q.length > 4 && q.startsWith(t) && t.length > 3 && t.length >= q.length * .7) s = CLEAN;
else {
const max = typos(q.length);
if (max && (t[0] === q[0] || t[1] === q[1])) {
const d = Math.min(distance(q, t, max), t.length > q.length ? distance(q, t.slice(0, q.length), max) + .4 : 9);
if (d <= max && (d < 2 || t[0] === q[0])) s = 5.4 - 1.5 * d; // Mission is not Nissin
}
}
if (s > best) best = s;
}
return best;
}
function find(query, limit = 20) {
const words = ask(query), q = words.join(' ');
if (!q) return [];
const tight = q.replace(/ /g, ''), side = [q, plain(query)].filter(x => x.includes(' ')).map(x => ` ${x}`), out = [];
for (const it of items) {
let s = 0;
if (it.n === q || it.k.includes(q)) s = 200;
else if (it.n.startsWith(q)) s = 150;
else if (it.k.some(k => k.startsWith(q))) s = 135;
else if (it.b.startsWith(q)) s = 130;
else if (tight.length > 2 && it.tight.some(t => t.startsWith(tight))) s = 120;
else if (side.some(x => ` ${it.n}`.includes(x))) s = 110; // the words side by side, as in the name
let sum = 0, all = true, fit = s > 0 ? 2 : 0; // 2: all that was typed is there, 1: only the start of a word, 0: with a typo
const taken = words.filter(w => it.tokens.includes(w)), v = words.map((w, i) => wordScore(w, it, i === words.length - 1, taken));
for (const x of v) { if (!x) all = false; sum += x; }
if (!fit) fit = v.every(x => x > CLEAN) ? 2 : v.every(x => x >= CLEAN) ? 1 : 0;
if (all) s = Math.max(s, 60 + 4 * sum / words.length);
if (!s && tight.length > 3) {
if (it.starts.some(t => t.startsWith(tight))) { s = 70; fit = 2; }
else if (it.tight.some(t => t.includes(tight))) { s = 66; fit = 1; } // corn, popcorn
else if (!taken.length) { // takis bbq is no slip for Takis Blue Heat: one word is right, the other is another word
const max = typos(tight.length);
for (const t of it.tight) { const d = distance(tight, t.slice(0, tight.length + (t.length > tight.length ? 0 : 1)), max); if (d <= max) s = Math.max(s, 58 - 8 * d); }
}
}
if (s) out.push([s, it, fit]);
}
out.sort((a, b) => b[0] - a[0] || a[1].n.length - b[1].n.length || (a[1].n < b[1].n ? -1 : 1));
const top = out.length ? out[0][0] : 0, best = Math.max(...out.map(x => x[2]));
return out.filter(x => (x[0] >= top - 95 || x[0] >= 80) && x[2] === best).slice(0, limit).map(x => x[1]).reduce((r, it) => (r.push(it), r), Object.assign([], { close: best < 2 })); // close: nothing here has all that was typed
}
function meant(query) {
const all = find(query, 40), one = all.length === 1 && !all.close ? all[0] : null, q = ask(query).join(' '), t = q.replace(/ /g, '');
const named = all.filter(it => it.n === plain(query) || `${it.b} ${it.n}` === q || ask(it.name).join(' ') === q || it.tight[0] === t || it.called.includes(q));
if (named.length === 1) return named[0];
if (!one || OTHER.has(q)) return null;
const w = ask(query), name = ask(one.name), brand = one.b.split(' ');
const maker = ask(one.brand.replace(/\(.*?\)/g, ''));
if (w.length < maker.length && w.every(x => maker.some(y => same(x, y)))) return null; // only a piece of the brand
if (kind(w) && !one.n.startsWith(q) && !maker.every(x => w.some(y => same(x, y)))) return null; // Cup Noodles and Sour Punch are names
const bare = plain(one.name.replace(/\(.*?\)/g, '')).split(' ').filter((x, i) => x !== brand[i] && !/^(original|classic)$/.test(x));
let own = 0; // the brand typed in front of the name
while (own < brand.length && w[own] && same(w[own], brand[own])) own++;
return one.tight.some(x => same(x, t)) || name.some((_, i) => same(name.slice(0, i + 1).join(''), t))
|| (w.every(x => name.some(y => same(x, y))) && w.some(x => same(x, name[0])))
|| (bare.length === w.length - own && bare.every((x, i) => same(x, w[own + i]))) ? one : null;
}
function guess(query, found, done) {
if (!found.length) return 0;
if (found.close) return 2;
if (found.length > 1 || meant(query)) return 0;
const it = found[0], w = ask(query), q = w.join(' '), t = q.replace(/ /g, '');
const last = w[w.length - 1], vague = kind(w.slice(0, -1)) && [...KIND].some(x => x.startsWith(last)); // so far only a kind of food: potato ch
const starts = x => x.startsWith(q) || x.replace(/ /g, '').startsWith(t), begins = starts(it.n) || (!vague && [`${it.b} ${it.n}`, ...it.k].some(starts));
const whole = it.tokens.some(x => same(x, last));
return done || (whole && !begins) ? 2 : whole || !begins ? 1 : 0;
}
function whole(it, query) {
const w = ask(query), t = w.join('');
const joined = s => s.split(' ').some((_, i, a) => a.some((_, j) => j >= i && same(a.slice(i, j + 1).join(''), t))); // koolaid, Kool-Aid
return w.every(x => it.tokens.some(y => same(x, y))) || [it.n, `${it.b} ${it.n}`, ...it.k].some(joined);
}
function listed(query, done) {
const found = find(query, 40), unsure = guess(query, found, done), match = (done && meant(query)) || null, w = ask(query), last = w[w.length - 1];
const has = it => whole(it, query) || (!done && w.length > 1 && w.slice(0, -1).every(x => it.tokens.some(y => same(x, y))) && it.tokens.some(y => y.startsWith(last))); // soy sau
return { found, unsure, match, ours: match ? [match] : unsure ? found.filter(has) : found };
}
function near(query, limit = 4) {
const words = ask(query).filter(w => w.length > 2), out = [];
const has = (it, w) => it.own.some(t => same(t, w));
const rare = words.map(w => { const n = items.filter(it => has(it, w)).length; return n ? Math.log(items.length / n) : 0; });
for (const it of items) {
const brand = it.b.split(' ');
let s = 0;
words.forEach((w, i) => { if (has(it, w)) s += rare[i] * (brand.some(b => same(b, w)) ? 2.5 : 1); });
if (s > 2.5) out.push([s, it]);
}
return out.sort((a, b) => b[0] - a[0] || a[1].n.length - b[1].n.length).slice(0, limit).map(x => x[1]);
}
return { items, signs: index.signs || [], find, meant, guess, listed, whole, near, ask, byCode: code => items.find(it => it.codes.includes(code)), bySlug: slug => items.find(it => it.slug === slug) };
}
const checks = d => {
let sum = 0;
for (let i = d.length - 2, w = 3; i >= 0; i--, w = 4 - w) sum += d[i] * w;
return (10 - sum % 10) % 10 === +d[d.length - 1];
};
function wide(s) { // the short number on small packs (UPC-E, 8 digits) written out in full
const d = s.slice(1, 7), l = d[5];
return s[0] + (l < '3' ? d.slice(0, 2) + l + '0000' + d.slice(2, 5) : l === '3' ? d.slice(0, 3) + '00000' + d.slice(3, 5)
: l === '4' ? d.slice(0, 4) + '00000' + d[4] : d.slice(0, 5) + '0000' + l) + s[7];
}
function gtin(text) { // '' when it cannot be a product number
let d = String(text || '').replace(/[\s-]/g, '');
if (!/^\d+$/.test(d)) return '';
if (d.length === 14 && d[0] === '0') d = d.slice(1);
if (d.length === 8) {
if (d[0] < '2' && checks(wide(d))) return wide(d).padStart(13, '0');
return checks(d) ? d.padStart(13, '0') : '';
}
return (d.length === 12 || d.length === 13) && checks(d) ? d.padStart(13, '0') : '';
}
const SITE = {"FINAL_ADDRESS": true, "email": "thehalalornah@vaultra.us", "PRO_YEAR_PRICE": "$29.99", "PRO_MONTH_PRICE": "$4.99", "PRO_YEAR_URL": "https://vaultra.us/cart/clear?return_to=/cart/add?items[][id]=68555359944781%26items[][quantity]=1%26items[][selling_plan]=23003365453%26return_to=/checkout", "PRO_MONTH_URL": "https://vaultra.us/cart/clear?return_to=/cart/add?items[][id]=68555359977549%26items[][quantity]=1%26items[][selling_plan]=23003398221%26return_to=/checkout", "PRO_CODES": [], "PRO_RENEWS": true, "FREE_START": 3, "FREE_A_DAY": 1, "SUPPORT_EMAIL": "thehalalornah@vaultra.us", "RING": {"caps": {" ": 200, "!": 300, "\"": 454, "#": 598, "$": 555, "%": 973, "&": 760, "'": 252, "(": 363, ")": 363, "*": 407, "+": 641, ",": 306, "-": 333, ".": 306, "/": 300, "0": 593, "1": 594, "2": 594, "3": 594, "4": 595, "5": 593, "6": 594, "7": 594, "8": 594, "9": 593, ":": 335, ";": 335, "<": 641, "=": 641, ">": 641, "?": 613, "@": 1000, "A": 723, "B": 720, "C": 732, "D": 738, "E": 682, "F": 620, "G": 802, "H": 752, "I": 299, "J": 601, "K": 722, "L": 589, "M": 869, "N": 752, "O": 792, "P": 680, "Q": 792, "R": 729, "S": 678, "T": 639, "U": 745, "V": 692, "W": 963, "X": 704, "Y": 697, "Z": 651, "[": 349, "\\": 300, "]": 349, "^": 641, "_": 517, "`": 226, "a": 578, "b": 607, "c": 570, "d": 607, "e": 582, "f": 323, "g": 606, "h": 600, "i": 265, "j": 263, "k": 567, "l": 265, "m": 888, "n": 600, "o": 612, "p": 607, "q": 607, "r": 378, "s": 555, "t": 339, "u": 599, "v": 545, "w": 794, "x": 570, "y": 545, "z": 518, "{": 393, "|": 252, "}": 393, "~": 641}, "halal": [3001, 688, 5], "haram": [3472, 688, 5], "depends": [5777, 688, 9], "likely": [3472, 1250, 15]}, "GROUND": "#041612", "MEANS": {"halal": "We read the whole label and nothing haram is on it. A halal certificate also checks the kitchen and the machines. We don’t.", "haram": "The label names something haram, like pork. Or it has meat, animal fat or gelatin and names no halal source.", "likely": "One of the ingredients often comes from a haram source, and the label does not say where this one is from. So we are careful.", "depends": "Halal groups do not agree on one of the ingredients. Or it is a restaurant, and one place can differ from the next."}, "ICONS": {"bars": "<path d=\"M3 5v14M6.5 5v14M9.5 5v14M13 5v14M15.5 5v14M18.5 5v14M21 5v14\"/>", "check": "<circle cx=\"10.5\" cy=\"10.5\" r=\"6.75\"/><path d=\"m15.5 15.5 5.75 5.75\"/>", "share": "<circle cx=\"6\" cy=\"12\" r=\"2.6\"/><circle cx=\"17.5\" cy=\"5.6\" r=\"2.6\"/><circle cx=\"17.5\" cy=\"18.4\" r=\"2.6\"/><path d=\"M8.4 10.7l6.8-3.8M8.4 13.3l6.8 3.8\"/>", "type": "<path d=\"M3 6h18v12H3Z\"/><path d=\"M6.5 10v4M10 10v4M13 10v4M16.5 10v4\"/>", "photo": "<path d=\"M3 7h4l2-3h6l2 3h4v13H3Z\"/><circle cx=\"12\" cy=\"13\" r=\"3.75\"/>", "on": "<path d=\"M4 12h15M13 5.5l6.5 6.5-6.5 6.5\"/>"}};
const SAY = { halal: 'HALAL', haram: 'HARAM', likely: 'MOST LIKELY HARAM', depends: 'IT DEPENDS' };
const set = document.querySelector('script[data-root]').dataset;
const ROOT = new URL(set.root, location.href).href;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const at = p => new URL(p, ROOT).href;
const main = () => document.getElementById('main');
const UA = navigator.userAgent;
const IOS = /iPhone|iPad|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const ANDROID = /Android/.test(UA);
const INSIDE = /Instagram/i.test(UA) ? 'Instagram' : /BytedanceWebview|musical_ly|Trill|TikTok|aweme/i.test(UA) ? 'TikTok' : /Barcelona/.test(UA) ? 'Threads' : /FBAN|FBAV|FB_IAB/.test(UA) ? 'Facebook' : /Snapchat/.test(UA) ? 'Snapchat' : ''; // opened from a link in there
const INSTALLED = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const icon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">${SITE.ICONS[k]}</svg>`;
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const sayDay = d => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const store = { // named, because other pages can live on the same address
get(k, d) { try { return JSON.parse(localStorage.getItem(`halal-or-nah ${k}`)) ?? d; } catch (e) { return d; } },
set(k, v) { try { localStorage.setItem(`halal-or-nah ${k}`, JSON.stringify(v)); } catch (e) { /* private window: the cookie still holds it */ } },
};
set.root = ROOT;
$$('link[rel~=icon], link[rel=apple-touch-icon], link[rel=manifest], .dock a').forEach(l => { l.href = l.href; });
const GO = { halal: 'halal', haram: 'haram', likely: 'likely', depends: 'depends', HALAL: 'halal', HARAM: 'haram', MOST_LIKELY_HARAM: 'likely', IT_DEPENDS: 'depends' };
const nm = s => esc(s).replace(/[\w-]+/g, x => (x.length < 13 && /\w-\w/.test(x) ? `<span class="nb">${x}</span>` : x)); // Filet-O-Fish stays in one piece
const mini = inside => `<span class="mini"><svg viewBox="0 0 72 72" aria-hidden="true"><circle class="l" cx="36" cy="36" r="26"/></svg>${inside}</span>`;
const CODE = '<svg class="code" viewBox="0 0 26 18" aria-hidden="true"><path d="M1 0v18M4.5 0v18M7 0v18M11 0v18M14.5 0v18M17 0v18M21 0v18M24.5 0v18"/></svg>'; // a pack we only know by its bars
const picOf = it => (it.pic ? `<img class="pic${/\.webp$/.test(it.pic) ? '' : ' flat'}" src="${ROOT}${it.pic}" alt="" width="48" height="48" loading="lazy" decoding="async">` : `<span class="pic letter" aria-hidden="true">${esc(it.name.replace(/[^A-Za-z0-9]/g, '').slice(0, 1).toUpperCase())}</span>`);
function row(it, o = {}) { // the answer shows after the tap, never before
const open = o.code && it.loose && it.loose.includes(o.code); // this very pack: nobody compared its list with ours yet
return `<li><a class="row" href="${ROOT}is/${it.slug}/${open ? `?n=${o.code}` : ''}">${mini(picOf(it))}<span class="txt"><b>${nm(it.name)}</b><span class="ans">${open ? '<span class="tag pack">Check this pack</span>' : '<i>Tap for the answer</i>'}</span></span></a></li>`;
}
let heard;
function said(text, label, act) {
$$('.said').forEach(x => (x.closest('.gone') || x).remove());
const t = document.createElement('div');
t.className = 'said';
t.innerHTML = `<p>${esc(text)}</p>${label ? `<button type="button">${esc(label)}</button>` : ''}`;
if (label) $('button', t).onclick = () => { t.remove(); act(); };
$('#heard').textContent = text;
clearTimeout(heard);
heard = setTimeout(() => { $('#heard').textContent = ''; }, 4000);
return t;
}
async function copy(text) {
const a = document.createElement('textarea'), was = document.activeElement;
a.value = text; a.setAttribute('readonly', ''); a.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
document.body.append(a); a.select(); a.setSelectionRange(0, text.length);
let ok = false;
try { ok = document.execCommand('copy'); } catch (e) { /* try the newer way */ }
a.remove();
if (was && was.focus) was.focus({ preventScroll: true });
if (ok) return true;
try { await navigator.clipboard.writeText(text); return true; } catch (e) { return false; }
}
async function share(d, under) {
if (navigator.share) {
try { await navigator.share(d); return; } catch (e) { if (e.name === 'AbortError') return; }
}
const say = t => (typeof under === 'function' ? under(t) : under.after(t));
say(said(await copy([d.text, d.url].filter(Boolean).join('\n')) ? 'Copied. Paste it anywhere.' : 'Sharing did not work here.'));
}
let finder = null, asked = null;
const useList = d => { finder = makeSearch(d);
const held = (d.held || []).map(([slug, name, codes]) => ({ slug, codes, words: plain(name).split(' ') }));
finder.taken = (code, name) => { const has = new Set(plain(name || '').split(' ')); return (held.find(h => h.codes.includes(code) || h.words.every(w => has.has(w))) || {}).slug || ''; }; // did we take back our answer for it?
return finder; };
function index() {
if (!asked) {
const mine = asked = fetch(at(set.index)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
.then(d => (asked === mine ? useList(d) : asked));
mine.catch(() => { if (asked === mine) asked = null; });
}
return asked;
}
let pages = null, stale = false, leaving = [];
const keyOf = u => (u.origin + u.pathname).startsWith(ROOT) ? (u.origin + u.pathname).slice(ROOT.length).replace(/index\.html$/, '') : null;
const onLeave = f => leaving.push(f);
function leave() { leaving.splice(0).forEach(f => f()); closeSheet(); $('#heard').textContent = ''; }
const page = document.documentElement;
let turns = 0, here = keyOf(location);
function move(way, put) {
const mine = ++turns, old = () => { page.className = page.className.replace(/ ?go-\w+/g, ''); };
old();
if (!way || calm() || document.hidden || !document.startViewTransition) { put(); return false; }
page.classList.add(`go-${way}`);
const t = document.startViewTransition(() => { if (mine === turns) put(); }), over = () => { if (mine === turns) old(); };
t.ready.catch(() => {}); t.finished.then(over, over);
return true;
}
function draw(p, o = {}) {
const key = keyOf(location), way = o.keep || o.find || o.native || key === here ? '' : o.back ? 'back' : o.landed ? 'land' : 'on';
here = key;
const address = location.href;
if (!move(way, () => paint(p, o, address)) && way) main().classList.add('enter');
}
function paint(p, o, address) {
leave();
const box = document.createElement('template');
box.innerHTML = `<main id="main" class="${p.c}" data-kind="${p.k}"${p.a} tabindex="-1">${p.m}</main>`;
window.ended(box.content); // certificates that have run out, a pack nobody compared yet: see shell.html
if (o.back) box.content.firstChild.classList.remove('fresh'); // on the way back everything already stands
pinLinks(box.content, address);
main().replaceWith(box.content);
document.title = p.t;
$('meta[name=theme-color]').content = p.h || SITE.GROUND;
$$('.dock a').forEach(a => (a.dataset.tab === p.b ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
if (window.lateFont) { document.fonts.add(window.lateFont); window.lateFont = null; }
if (p.k === 'answer') window.seat(main());
enter(o);
if (o.keep) return;
if (o.find && $('#q')) { /* the field has it already */ }
else { const h = $('h1', main()); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
scrollTo(0, o.y || 0);
}
let notes = null, noteTimer;
function note(o) { notes = { ...notes, ...o }; clearTimeout(noteTimer); noteTimer = setTimeout(keepNotes, 250); }
function keepNotes() {
clearTimeout(noteTimer);
if (notes) try { history.replaceState({ ...history.state, ...notes }, ''); } catch (e) { /* only the way back forgets */ }
notes = null;
}
addEventListener('pagehide', keepNotes);
let depth = (history.state && history.state.i) || 0;
function go(url, o = {}) {
const u = new URL(url, location.href), p = pages && pages[keyOf(u)];
keepNotes();
if (!p || stale) { if (o.replace) location.replace(u.href); else location.href = u.href; return; }
history.scrollRestoration = 'manual';
if (!o.replace) depth++;
const st = { y: 0, in: o.replace ? history.state && history.state.in : 1, i: depth }; // in: there is a screen of ours to go back to; i: how many
try { history[o.replace ? 'replaceState' : 'pushState'](st, '', u.href); } catch (e) { location.href = u.href; return; }
draw(p, o);
}
addEventListener('popstate', e => {
clearTimeout(noteTimer); notes = null; // they belong to the screen that was just left
if (sheetPage) {
const stay = sheetPage === location.href && (e.state?.i || 0) === depth;
sheetPage = '';
closeSheet();
if (stay) return;
}
if (e.state?.sheet && keyOf(location) === here) {
const link = $$('a[data-says]').find(a => a.dataset.says === e.state.sheet);
if (link) return sheet(link.dataset.says, link);
}
const p = pages && pages[keyOf(location)];
if (!p || stale) return location.reload();
const to = (e.state && e.state.i) || 0, back = to <= depth;
depth = to;
draw(p, { y: e.state && e.state.y, back: true, native: e.hasUAVisualTransition || !back }); // native: the browser has moved the screens itself, with the thumb
});
addEventListener('scroll', () => note({ y: scrollY }), { passive: true });
document.addEventListener('click', e => {
const a = e.target.closest('a[href]');
if (a && !e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
if (a.dataset.says) { e.preventDefault(); return sheet(a.dataset.says, a); }
if (a.dataset.send) return sendVia(a, e);
if ('back' in a.dataset && history.state && history.state.in) { e.preventDefault(); return history.back(); }
const hash = a.getAttribute('href')[0] === '#';
if (hash) { // jump without touching the address
const to = document.getElementById(a.getAttribute('href').slice(1));
if (!to) return;
e.preventDefault();
to.scrollIntoView({ block: 'start' });
const h = to.matches('main') ? to : $('h2', to) || to;
h.tabIndex = -1; h.focus({ preventScroll: true });
return;
}
if (a.target || a.hasAttribute('download')) return;
const k = keyOf(a);
if (k !== null && pages && pages[k] && !stale) {
e.preventDefault();
carried = a.dataset.carry || ''; // never in the address: that would tell our host what somebody typed
go(a.href, { find: a.hasAttribute('data-find'), numbers: 'numbers' in a.dataset, scan: a.matches('.dock [data-tab=scan]') || k === 'scan/', replace: a.href === location.href });
}
return;
}
const m = e.target.closest('.print mark, .marked dt mark');
if (m && m.closest('.label')) { // a marked word opens what we know about it
const same = $$('.marked dt mark', m.closest('.label')).find(x => x.textContent.replace(/\s+/g, ' ').trim().toLowerCase() === m.textContent.replace(/\s+/g, ' ').trim().toLowerCase());
const link = same && $('a[data-says]', same.closest('dt').parentNode);
if (link) return sheet(link.dataset.says, link);
if (same) return same.scrollIntoView({ block: 'center' });
}
const b = e.target.closest('button');
if (!b) return;
if (b.dataset.save !== undefined) toggleSave(b);
else if (b.dataset.share !== undefined) shareAnswer(b);
else if (b.dataset.wholeList !== undefined) { // the lit word stays where it is, the rest of the list appears around it
const p = $('.print', b.parentNode), k = $('mark', p) || p, was = k.getBoundingClientRect().top;
p.classList.remove('cut'); b.remove();
scrollBy(0, k.getBoundingClientRect().top - was);
p.tabIndex = -1; p.focus({ preventScroll: true });
}
});
addEventListener('touchstart', () => {}, { passive: true }); // an iPhone shows the pressed state only when somebody listens
const short = slug => {
let h = 2166136261;
for (const c of slug) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
return (h >>> 0).toString(36).padStart(5, '0').slice(-5);
};
const ticket = x => short(x.s) + (x.c ? `-${x.c}` : ''); // with the number of a pack nobody has compared yet
const cookiePath = new URL(ROOT).pathname;
const cookieIds = () => ((document.cookie.match(/(?:^|; )saved=([^;]*)/) || [])[1] || '').split('.').filter(Boolean);
let saved = [].concat(store.get('saved', [])).filter((x, i, a) => x && x.s && a.findIndex(y => y && y.s === x.s) === i);
function keepSaved() {
store.set('saved', saved);
document.cookie = `saved=${saved.slice(0, 600).map(ticket).join('.')}; path=${cookiePath}; max-age=34560000; samesite=lax${location.protocol === 'https:' ? '; secure' : ''}`;
}
async function mergeSaved() { // an app fresh on the home screen gets the cookie and nothing else
const ids = cookieIds().map(x => x.split('-')).filter(([id]) => !saved.some(x => short(x.s) === id));
if (!ids.length) return false;
const f = await index();
let n = 0;
for (const [id, c] of ids) {
const it = f.items.find(x => short(x.slug) === id);
if (it && !isSaved(it.slug)) { saved.push({ s: it.slug, n: it.name, a: it.answer, d: today(), ...(c && { c }) }); n++; }
}
if (n) store.set('saved', saved);
return n > 0;
}
const isSaved = slug => saved.some(x => x.s === slug);
const packCode = () => ($('.forpack') ? gtin(new URLSearchParams(location.search).get('n') || '') : ''); // the number of the pack in the hand, while nobody has compared its list
function paintSave() {
for (const b of $$('[data-save]')) {
const on = isSaved(b.dataset.save);
b.setAttribute('aria-pressed', on);
$('span', b).textContent = on ? 'Saved' : 'Save';
}
}
function brief(t, source) { // keep feedback beside the control that produced it
const place = source.closest('.keepit');
if (!place) return;
if (place.nextElementSibling?.matches('.said')) place.nextElementSibling.remove();
place.after(t);
const end = () => (t.contains(document.activeElement) ? setTimeout(end, 2000) : t.remove());
setTimeout(end, 7000);
}
function toggleSave(b) {
const m = main().dataset, slug = b.dataset.save;
if (isSaved(slug)) {
const old = saved.slice();
saved = saved.filter(x => x.s !== slug); keepSaved(); paintSave();
brief(said('Removed from your list.', 'Undo', () => { saved = old; keepSaved(); paintSave(); b.focus(); }), b);
} else {
const c = packCode();
saved.unshift({ s: slug, n: m.name, a: m.answer, d: today(), ...(c && { c }) });
keepSaved(); paintSave();
savedSay().then(t => { if (b.isConnected && isSaved(slug)) brief(said(t, 'Your shelf', () => go(at('saved/'))), b); });
}
}
async function copyIsHere() { // the copy that opens without internet: is it really on this phone?
try {
const r = await navigator.serviceWorker.getRegistration(ROOT);
if (!r || !r.active) return false;
for (const k of await caches.keys()) if (/^halal-or-nah [0-9a-f]{10}$/.test(k)) {
const u = (await (await caches.open(k)).keys()).map(x => x.url);
if (u.includes(at('shell.html')) && u.some(x => x.startsWith(at('a/all.')))) return true;
}
} catch (e) { /* a browser without it */ }
return false;
}
const savedSay = async () => `Saved on this phone.${await copyIsHere() ? ' Opens without internet too.' : ''}`;
function shareAnswer(b) {
const m = main().dataset, c = m.slug && packCode();
share({ title: `Is ${m.name} halal?`, text: m.tell + (c ? ' This is for the pack we read. Compare your pack\u2019s list with it.' : ''), url: m.slug ? at(`is/${m.slug}/${c ? `?n=${c}` : ''}`) : m.kind === 'code' ? location.href : ROOT }, t => brief(t,b));
}
let prompt = null, lastSeen = '';
addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; });
function useful(what) { // how many answers somebody has opened here
if (what === lastSeen) return;
lastSeen = what;
store.set('used', store.get('used', 0) + 1);
}
function toHomeScreen() { // the taps for this very phone, or null where it makes no sense
if (!SITE.FINAL_ADDRESS || INSTALLED || INSIDE) return null;
if (prompt) return { text: 'Add it to your home screen.', act: async () => { const p = prompt; prompt = null; p.prompt(); await p.userChoice; } };
if (IOS) return { text: /CriOS/.test(UA) ? 'Add it to your home screen: tap Share beside the address, then Add to Home Screen.' : /FxiOS|EdgiOS|OPT\//.test(UA) ? 'Add it to your home screen: open the menu, tap Share, then Add to Home Screen.'
: 'Add it to your home screen: tap Share, then Add to Home Screen. No Share button? Tap the three dots first.' };
if (/SamsungBrowser/.test(UA)) return { text: 'Add it to your home screen: open the menu, tap Add page to, then Home screen.' };
return ANDROID ? { text: 'Add it to your home screen: open the menu with the three dots, then tap Add to Home screen.' } : null;
}
function tip() { // it stands under "What now?", so it covers nothing and moves nothing
const how = toHomeScreen(), seen = store.get('tip', 0), after = $$('.whatnow', main()).pop();
if (!how || !after || store.get('used', 0) < 2 || seen > 4) return;
store.set('tip', seen + 1); // five times at most, also when nobody touches it
const el = document.createElement('aside');
el.className = 'tip'; el.setAttribute('aria-label', 'Home screen');
el.innerHTML = `<b>Want it one tap away?</b><p>${how.text}</p><div class="btns"><button class="btn" type="button">${how.act ? 'No thanks' : 'Got it'}</button>${how.act ? '<button class="btn yes" type="button">Add it</button>' : ''}</div>`;
$('.btn', el).onclick = () => { store.set('tip', 9); el.remove(); };
if (how.act) $('.yes', el).onclick = () => { store.set('tip', 9); el.remove(); how.act(); };
after.after(el);
}
function homeScreenLine(el) { // the same, quietly, at the foot of the start page
const how = toHomeScreen();
if (!how || !el) return;
el.innerHTML = `Want it one tap away? ${how.text}${how.act ? ' <button class="btn" type="button">Add it</button>' : ''}`;
if (how.act) $('button', el).onclick = () => { el.hidden = true; how.act(); };
el.hidden = false;
}
let says = null, sheetFrom = null, sheetPage = '';
function closeSheet() { const d = $('#sheet'); if (d.open) d.close(); }
async function sheet(key, from) {
const d = $('#sheet');
if (sheetPage || d.open) return;
try { says = says || await fetch(at(set.says)).then(r => { if (!r.ok) throw 0; return r.json(); }); }
catch (e) { if (from.isConnected) go(from.href); return; }
const x = says[key];
if (d.open || !from.isConnected) return; // tapped twice, or the page has changed meanwhile
if (!x) return go(from.href);
d.innerHTML = `<div class="sheet-in"><h2 id="sheet-h" tabindex="-1"><mark>${esc(key.replace(/ \(.*/, ''))}</mark></h2><p>${esc(x[0])}</p>${x[1] ? `<p><strong>Can come from:</strong> ${esc(x[1])}</p>` : ''}
<h3>What halal groups say</h3><ul class="says">${x[2].map(([n, t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a> ${esc(t)}</li>`).join('')}</ul></div>
<div class="sheet-end"><button class="btn main wide" type="button">Close</button></div>`;
sheetFrom = from;
$('.sheet-end button', d).onclick = dismissSheet;
if (d.showModal) d.showModal(); else return go(from.href);
keepNotes();
try {
if (!history.state?.sheet) history.pushState({ ...history.state, sheet: key }, '');
sheetPage = location.href;
} catch (e) { /* then Back leaves the page at once */ }
$('#sheet-h').focus();
$('.sheet-in', d).scrollTop = 0;
}
function dismissSheet() {
if (!$('#sheet').open) return;
closeSheet();
if (sheetPage && history.state?.sheet) history.back();
}
$('#sheet').addEventListener('click', e => { if (e.target.id === 'sheet') dismissSheet(); });
$('#sheet').addEventListener('cancel', e => { e.preventDefault(); dismissSheet(); });
$('#sheet').addEventListener('close', () => {
if (sheetFrom?.isConnected && !$('#sheet').open) sheetFrom.focus({ preventScroll: true });
});
function loadPicture(img) { if (img.dataset.src) { img.src = img.dataset.src; delete img.dataset.src; } }
function watchPictures() {
const lazy = $$('main img[data-src]');
if (!lazy.length) return;
if (window.IntersectionObserver) {
const io = new IntersectionObserver(entries => entries.forEach(e => {
if (e.isIntersecting) { loadPicture(e.target); io.unobserve(e.target); }
}), { rootMargin: '140px' });
lazy.forEach(x => io.observe(x));
onLeave(() => io.disconnect());
} else lazy.forEach(loadPicture);
}
function picker() {
const eye = $('.eye'), slides = $$('.pick'), dots = $$('.pips i');
watchPictures();
if (slides.length < 2) return;
let i = 0, start, swiped = false;
function step(dir, remember = true) {
const last = slides[i], focused = document.activeElement === last;
last.hidden = true;
dots[i].classList.remove('active');
i = (i + dir + slides.length) % slides.length;
const now = slides[i];
loadPicture($('img', now));
now.hidden = false;
dots[i].classList.add('active');
if (focused) now.focus({ preventScroll: true });
if (remember) note({ pick: i });
if (remember && !calm() && eye.animate) {
$('.dial', eye).animate([{ transform: 'rotate(' + dir * -52 + 'deg)' }, { transform: 'none' }], { duration: 560, easing: 'ease-out' });
now.animate([{ opacity: 0, transform: 'translateX(' + dir * 55 + 'px) scale(.78)' }, { opacity: 1, transform: 'none' }], { duration: 350, easing: 'cubic-bezier(.2,.92,.24,1.13)' });
}
}
const selected = history.state && history.state.pick;
if (selected > 0 && selected < slides.length) step(selected, false);
$('.prev').onclick = () => step(-1);
$('.next').onclick = () => step(1);
$('.aim').onkeydown = e => {
if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1); }
};
eye.onpointerdown = e => {
if (!e.isPrimary || e.button !== 0 || eye.closest('.filming')) return;
start = e.clientX;
swiped = false;
slides[i].setPointerCapture(e.pointerId);
};
eye.ondragstart = e => e.preventDefault();
eye.onpointermove = e => {
if (start == null || !e.isPrimary || calm()) return;
const d = Math.max(-65, Math.min(65, e.clientX - start));
eye.style.setProperty('--drag', d + 'px');
eye.style.setProperty('--spin', d * .6 + 'deg');
};
eye.onpointercancel = eye.onpointerup = e => {
if (start == null || !e.isPrimary) return;
const d = e.clientX - start;
start = null;
eye.style.removeProperty('--drag');
eye.style.removeProperty('--spin');
if (e.type === 'pointerup' && Math.abs(d) > 32) { swiped = true; step(d < 0 ? 1 : -1); }
};
eye.onclick = e => { if (swiped && e.detail) e.preventDefault(); };
}
function home(o) {
picker();
const q = $('#q'), hits = $('#hits'), say = $('#qsay'), clear = $('.clear'), form = $('.find');
const cam = lens(o);
const asks = new URLSearchParams(location.search);
function numbers(on) { // from the camera: the keys with the numbers come up, and one tap leads to the letters
main().classList.toggle('bynumber', on);
q.inputMode = on ? 'numeric' : 'search';
q.placeholder = on ? 'Numbers under the bars' : 'Snack name or barcode';
}
$('[data-letters]').onclick = () => { q.value = ''; numbers(false); run(); q.blur(); q.focus(); };
function search(on) { // the ring makes room for the list, the field goes to the top
if (main().classList.contains('searching') === on) return;
main().classList.toggle('searching', on);
if (on) form.insertAdjacentHTML('afterbegin','<h1 class="vh">Search by name or barcode</h1>');
numbers(!!o.numbers);
$$('.dock a').forEach(a => (a.dataset.tab === (on ? 'check' : 'scan') ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
if (on) { cam.end(); scrollTo(0, 0); }
}
q.addEventListener('focus', () => {
if (main().classList.contains('searching')) return;
keepNotes();
try { history.pushState({ y: 0, in: 1, i: ++depth }, '', at('?find')); } catch (e) { /* then Back leaves the page */ }
search(true);
});
let timer, later, others = [], now = null;
const links = () => $$('a.row, a.btn, .also a', hits);
const starts = (x, w) => { const its = plain(`${x.brand} ${x.name}`).split(' '); return w.every(t => its.some(i => i.startsWith(t))); };
const typeIt = text => `href="${ROOT}label/" data-carry="${esc(text.slice(0, 60))}"`;
async function run(done, typed) { // done: Enter was pressed, nothing more is coming; typed: by hand just now, not brought back by the way back
const text = q.value.trim(), on = plain(text).length > 0;
clear.hidden = !q.value;
[$('.try'), $('.rest')].forEach(x => { x.hidden = on; });
hits.hidden = !on;
note({ q: q.value });
clearTimeout(timer); clearTimeout(later); say.textContent = '';
now = null;
if (!on) { hits.innerHTML = say.textContent = ''; others = []; return; }
if (text.length > 70 || text.split(',').length > 3) { // a whole label landed here
hits.innerHTML = `<div class="none"><p>${say.textContent = 'This looks like a whole ingredient list. We can answer that right away.'}</p><div class="btns"><a class="btn main" data-whole href="${ROOT}label/">Get the answer</a></div></div>`;
$('[data-whole]', hits).onclick = () => { try { sessionStorage.setItem('halal-or-nah label', q.value.trim()); } catch (e) { /* then it is pasted once more */ } };
return;
}
if (!finder) {
later = setTimeout(() => { hits.innerHTML = '<p class="soft">Getting the list</p>'; }, 250);
try { await index(); } catch (e) {
clearTimeout(later);
hits.innerHTML = '<p>The list did not load. Check your signal.</p><div class="btns"><button class="btn main" type="button">Try again</button></div>';
$('button', hits).onclick = () => run();
return;
}
clearTimeout(later);
if (q.value.trim() !== text) return;
}
if (/^[\d\s-]{6,}$/.test(text) || (done && /^[\d\s-]+$/.test(text))) return number(text, typed);
const w = finder.ask(text), { found, unsure, match, ours } = finder.listed(text, done);
const me = now = { text, w, ours, word: text.length > 2 ? wordHit(text) : null, near: null };
if (done && !match && !me.word && found.length) {
me.prompt = found.length > 1 && !unsure && found.some(x => finder.whole(x, text))
? 'Which one are you holding?' : found.length === 1 ? 'Did you mean this one?' : 'Did you mean one of these?';
if (unsure) me.near = found;
}
others = others.filter(x => starts(x, w)); // what still fits stays where it is
me.wait = true; // the line under the list comes when the list is whole, so nothing jumps
if (ours.length || others.length || me.word) show(); else later = setTimeout(() => { hits.innerHTML = '<p class="soft">Looking</p>'; }, 300);
if (done && (ours.length || me.word || me.near)) { clearTimeout(later); me.wait = false; return show(); }
const suggest = await loadNames().catch(() => null), ask = async (t, limit) => {
const got = suggest && await suggest(t, { limit }).catch(() => null), seen = new Set();
me.down = !got; // no signal: only our own products are here
return (got || []).filter(x => !x.slug && x.barcode && !finder.byCode(x.barcode) && !finder.taken(x.barcode, `${x.brand} ${x.name}`) && !seen.has(plain(x.name)) && seen.add(plain(x.name)));
};
const got = text.length === 1 ? [] : await ask(w.join(' '), 24);
if (now !== me) return; // somebody has typed on: this one is too late
others = got; me.wait = false;
if (others.length && found.close && !others.some(x => starts(x, w))) me.ours = found; // a slip (kikoman), and no pack is called that: ours still come first
if (others.length) loadAuto().catch(() => {}); // the next tap may need it
if (!ours.length && !others.length && !me.word) { // nothing has all that was typed: what comes nearest, and nothing green beside a guess
const near = [...found, ...finder.near(text)], last = w[w.length - 1], less = [];
for (let k = 1; k < 4 && last.length - k > 2; k++) less.push([...w.slice(0, -1), last.slice(0, -k)].join(' '));
if (w.length > 1) less.push(...w.filter(x => x.length > 3).sort((a, b) => b.length - a.length));
let far = [];
for (const t of less) if (!far.length && near.length < 4) far = await ask(t, 6);
if (now !== me) return;
me.near = [...near.filter((x, i) => near.indexOf(x) === i).slice(0, far.length ? 3 : 6), ...far];
me.near.down = me.down;
if (me.near.length === 1) me.prompt = 'Did you mean this one?';
}
clearTimeout(later);
show();
}
function bold(name, w) { // the letters somebody typed stand out in the name
return name.split(/(\s+|[-/(])/).map(p => {
const t = plain(p).replace(/ /g, ''), hit = w.filter(x => t.startsWith(x)).sort((a, b) => b.length - a.length)[0];
if (!hit) return esc(p);
let n = 0, i = 0;
while (i < p.length && n < hit.length) n += plain(p[i++]).replace(/ /g, '').length;
return `<strong>${esc(p.slice(0, i))}</strong>${esc(p.slice(i))}`;
}).join('');
}
const hint = (x, w) => (x.slug
? `<li><a class="row sug" href="${ROOT}is/${x.slug}/">${mini(picOf(x))}<span class="txt"><span class="n">${bold(x.name, w)}</span><i class="soft">We checked this one</i></span></a></li>`
: `<li><a class="row sug" href="${ROOT}code/?n=${x.barcode}${x.differs ? '&amp;differs' : ''}">${mini(CODE)}<span class="txt"><span class="n">${bold(x.name, w)}</span><i>Automatic answer</i></span></a></li>`);
const lookUp = text => `${ROOT}code/?q=${encodeURIComponent(text.slice(0, 80))}`;
function room() { // how many rows stand between the field and the keyboard
const v = window.visualViewport, one = $('.sug', hits), h = one && one.offsetHeight || 66;
if (!v || document.activeElement !== q) return 6;
return Math.max(3, Math.min(6, Math.floor((v.offsetTop + v.height - hits.getBoundingClientRect().top - 40) / h)));
}
function show() {
if (!now) return;
const { text, w, ours, word, near } = now, all = near ? near : [...ours, ...others], most = room() - (word ? 1 : 0), first = all[0];
hits.innerHTML = (now.prompt ? `<p class="which" tabindex="-1">${now.prompt}</p>` : (!near && all.length ? '<p class="matches">Matching snacks</p>' : '') + (near ? `<p class="which" tabindex="-1">${near.length ? `Nothing is called <strong>${esc(text)}</strong>. Close names:` : near.down ? 'No signal right now, so we can only search the snacks we have checked ourselves.' : `We know no snack called <strong>${esc(text)}</strong>. We can look it up for you.`}</p>` : '')
) + `<ul class="rows sugs">${word ? `<li><a class="row sug" href="${ROOT}words/?word=${word.id}"><span class="txt"><span class="n"><mark${word.level === 1 ? '' : ' class="look"'}>${esc(word.word)}</mark></span><i class="soft">${esc(word.line)}</i></span></a></li>` : ''}${all.slice(0, most).map(x => hint(x, w)).join('')}</ul>`
+ (near ? `${near.length ? `<p class="soft">${near.length === 1 ? 'If not, we' : 'We'} haven’t checked ${esc(text)} yet.</p>` : ''}<div class="btns after">${near.down ? '' : `<a class="btn main wide" href="${lookUp(text)}">Look it up for me</a>`}<a class="btn${near.down ? ' main' : ''}" href="${ROOT}scan/">Scan the barcode</a><a class="btn" ${typeIt(text)}>Type its list</a><a class="btn" href="${askUrl({name:text})}">Ask us</a></div>`
: now.wait ? '' : `${ours.length > most ? `<p class="also"><button class="btn" type="button" data-all>All ${ours.length} we have checked</button></p>` : ''}<p class="also">Not here? <a href="${lookUp(text)}">Look it up</a> or <a href="${ROOT}scan/">scan the barcode</a>.</p>`);
if ($('[data-all]', hits)) $('[data-all]', hits).onclick = () => { hits.innerHTML = `<ul class="rows">${ours.map(it => row(it)).join('')}</ul>`; now = null; $('a', hits).focus({ preventScroll: true }); };
clearTimeout(timer);
timer = setTimeout(() => {
const n = Math.min(all.length, most);
say.textContent = near ? `We haven’t checked ${text} yet.${n ? ` ${n} close names are listed.` : ''}${near.down ? ' No signal.' : ' We can look it up for you.'}` : first ? `${n} ${n === 1 ? 'guess' : 'guesses'}. First: ${first.name}, ${first.slug ? 'we checked this one' : 'automatic answer'}.` : '';
}, 700);
}
function number(text, typed) {
const digits = text.replace(/\D/g, '').length, whole = gtin(text);
if (typed && whole && digits > 11) later = setTimeout(() => { if (q.isConnected && q.value.trim() === text) $('.rows a.row', hits).click(); }, digits > 12 ? 60 : 450); // a whole number is as good as a scan; after twelve digits a thirteenth may still come
const code = gtin(text), it = code && finder.byCode(code);
if (it) { hits.innerHTML = `<ul class="rows sugs">${it.loose.includes(code) ? row(it, { code }) : hint(it, [])}</ul>`; say.textContent = it.loose.includes(code) ? `${it.name}. Check this pack: we have not compared its list with ours.` : `${it.name}. We checked this one.`; }
else if (code) { hits.innerHTML = `<ul class="rows sugs"><li><a class="row sug" data-number href="${ROOT}code/?n=${code}">${mini(CODE)}<span class="txt"><span class="n">Barcode <strong>${plainCode(code)}</strong></span><i>Automatic answer</i></span></a></li></ul>`; say.textContent = 'We have not checked this barcode ourselves yet. Press Enter for the automatic answer.'; }
else {
const n = text.replace(/\D/g, '').length;
hits.innerHTML = `<p class="soft">${n < 8 || (n > 8 && n < 12) ? `That is ${n} numbers. Packs have 12 or 13, small packs 8.` : 'One of these numbers is off. Compare them with the pack once more.'}</p>`;
say.textContent = '';
}
}
form.onsubmit = async e => {
e.preventDefault();
const typed = q.value;
await run(true);
if (!q.isConnected || q.value !== typed) return;
const first = $('[data-whole], .rows a.row', hits), stop = $('.which', hits);
if (first && !stop) return first.click();
if (!first && /^[\d -]*$/.test(typed)) {
hits.hidden = false;
if (typed.replace(/\D/g, '').length < 6) hits.innerHTML = '<p class="soft">Type the numbers under the bars. Packs have 12 or 13, small packs 8.</p>';
say.textContent = hits.innerText;
return;
}
q.blur(); // the keyboard goes away, the list stays
if (stop) stop.focus({ preventScroll: true });
};
const fit = () => show();
if (window.visualViewport) { visualViewport.addEventListener('resize', fit); onLeave(() => visualViewport.removeEventListener('resize', fit)); }
q.oninput = () => run(false, true);
clear.onclick = () => { q.value = ''; run(); q.focus(); };
form.onkeydown = e => {
const l = links(), i = l.indexOf(document.activeElement);
if (e.key === 'ArrowDown' && l.length) { e.preventDefault(); l[Math.min(i + 1, l.length - 1)].focus(); }
else if (e.key === 'ArrowUp' && i > -1) { e.preventDefault(); if (i) l[i - 1].focus(); else q.focus(); }
else if (e.key === 'Escape') { e.preventDefault(); if (q.value) { q.value = ''; run(); q.focus(); } else $('.exit-search').click(); }
};
q.addEventListener('focus', () => loadNames().catch(() => { /* ours are there without it */ }));
const start = (o.back || o.first) && history.state && history.state.q || asks.get('q') || (o.first ? q.value : '');
if (start) { q.value = start; search(true); run(); }
else if (o.find || asks.has('find')) { search(true); if (o.find || o.first) q.focus(); }
else if (o.scan || window.early || (o.back && history.state && history.state.cam)) cam.begin();
else if (!o.back && (INSTALLED || keyOf(location) === 'scan/')) cam.again();
window.early = 0;
homeScreenLine($('#home-tip'));
}
function wordHit(text) {
const f = findWords(text);
return f.length && f[0].text.length >= text.trim().length - 1 ? f[0] : null;
}
function replay(m) {
if (calm()) return;
const b = document.createElement('button');
b.className = 'replay';
b.type = 'button';
b.innerHTML = '<span class="vh">Replay the reveal</span>';
$('.stage', m).append(b);
b.onclick = () => {
if (calm()) return;
m.classList.remove('fresh');
void m.offsetWidth;
m.classList.add('fresh');
};
}
function answer(o) {
watchPictures();
paintSave();
const m = main();
if (!m.classList.contains('uncompared')) replay(m);
if (o.first && document.fonts) document.fonts.ready.then(() => { if (m.isConnected && scrollY < 9) window.seat(m); });
if (o.back) return;
useful(m.dataset.slug);
tip();
if (!m.classList.contains('uncompared')) m.classList.add('fresh');
}
let scanModule = null;
const loadScan = () => scanModule || (scanModule = import(at(set.scan)).catch(e => { scanModule = null; throw e; }));
const BROWSER = IOS ? 'Safari' : 'Chrome', HERE = location.host + new URL(ROOT).pathname.replace(/\/$/, '');
let camera = false; // it has been allowed on this page already
const allowed = async () => { // before the first question, or was it answered with yes already?
if (camera) return true;
try { return (await navigator.permissions.query({ name: 'camera' })).state === 'granted'; } catch (e) { return false; }
};
const AGAIN = ['The camera stayed off', 'Tap Try again, then Allow. No picture leaves your phone.', [], 1];
function whyNot(x, quick) { // quick: the phone said no without asking
if (INSIDE && x !== 'busy' && x !== 'photo' && x !== 'broken') return [`The camera doesn\u2019t open inside ${INSIDE}`, 'Type the name of your snack below. That works right here.', [], 0, 1];
if (x === 'denied') {
if (IOS && INSTALLED) return quick ? ['The camera is off', 'Three taps turn it on:', ['Close this page all the way', 'Open it again from your home screen', 'Tap Scan a barcode, then Allow'], 0] : AGAIN;
const own = UA.match(/CriOS|FxiOS|EdgiOS/);
if (own) return ['The camera is off', 'Turn it on for this browser:', ['Open the Settings of your iPhone', `Tap Apps, then ${{ CriOS: 'Chrome', FxiOS: 'Firefox', EdgiOS: 'Edge' }[own[0]]}`, 'Turn Camera on and come back'], 1];
if (!quick) return AGAIN;
if (IOS) return ['The camera is off', 'Turn it on for this page:', ['Tap the button left of the address', 'Tap Website Settings, then Camera', 'Choose Allow and come back'], 1];
if (ANDROID) return ['The camera is off', 'Turn it on for this page:', ['Tap the sign left of the address', 'Tap Permissions, then Camera', 'Choose Allow and come back'], 1];
return ['The camera is off', 'Allow it beside the address, then try again.', [], 1];
}
if (x === 'no-camera') return ['We found no camera', 'Type the name or the barcode number below.', [], 0];
if (x === 'busy') return ['The camera is busy', 'Another app or page is using it. Close that one, then try again.', [], 1];
if (x === 'photo') return ['No barcode in that photo', 'Get close, so the bars fill the picture, and keep it sharp.', [], 0];
if (x === 'broken') return ['We could not open that photo', 'Try another one, or type the name below.', [], 0];
if (x === 'load') return ['The scanner did not load', navigator.onLine === false ? 'You have no signal. Typing the name works without it.' : 'Check your signal, then try again.', [], 1];
return [`This browser can\u2019t open the camera`, 'Type the name of your snack below. That works right here.', [], 0, 1];
}
function lens(o) {
const box = $('.lens'), eye = $('.eye', box), video = $('video', box), pane = $('canvas', box), say = $('#scan-say'), light = $('[data-light]', box), stop = $('[data-stop]', box), photo = $('#photo'), help = $('.help', box), starts = $$('[data-start]', box);
let s = null, on = false, asking = 0, gone = false, later = [], since = 0, turn = 0;
const hush = () => later.splice(0).forEach(clearTimeout);
const tell = (head, text) => { say.innerHTML = `${head}${text ? `<span>${text}</span>` : ''}`; };
const seat = () => {
const r = eye.parentNode.getBoundingClientRect(), frame = box.getBoundingClientRect();
if (!r.width) return;
box.style.setProperty('--cx', `${Math.round(r.left + r.width / 2 - frame.left)}px`);
box.style.setProperty('--cy', `${Math.round(r.top + r.height / 2 - frame.top)}px`);
box.style.setProperty('--aim', `${eye.offsetWidth}px`);
};
function state(name) { // the ring moves to its new place with one transform, everything else is there at once
const a = eye.getBoundingClientRect(), was = box.dataset.state;
if (was === name) return;
box.dataset.state = name; box.classList.remove('slow');
box.classList.toggle('stuck', name === 'off');
main().classList.toggle('filming', /^(asking|on|found)$/.test(name));
help.hidden = name !== 'off';
const b = eye.getBoundingClientRect();
if (Math.abs(a.width - b.width) > 2 && a.width && b.width && !calm() && eye.animate) eye.animate([{ transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${a.width / b.width})` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.16,.84,.3,1)' });
if (name === 'on' || name === 'asking') seat();
}
const mirror = () => {
const pen = pane.getContext('2d');
let last = 0;
cancelAnimationFrame(turn); // 'running' comes again after the page was hidden
if (!pen) return;
const step = t => {
if (gone || !on || box.dataset.state !== 'on') return; // the last frame stays while the ring closes on the bars
turn = requestAnimationFrame(step);
const vw = video.videoWidth, vh = video.videoHeight;
if (t - last < 30 || video.readyState < 2 || !vw || !vh) return;
last = t;
const d = Math.min(devicePixelRatio || 1, 2), k = Math.min(1, Math.max(pane.clientWidth * d / vw, pane.clientHeight * d / vh));
const w = Math.max(1, Math.round(vw * k)), h = Math.max(1, Math.round(vh * k));
if (pane.width !== w || pane.height !== h) { pane.width = w; pane.height = h; }
pen.drawImage(video, 0, 0, w, h); // object-fit crops it exactly like the video
};
turn = requestAnimationFrame(step);
};
const found = r => {
if (gone) return;
if (navigator.vibrate && !(navigator.userActivation && !navigator.userActivation.hasBeenActive)) navigator.vibrate(40); // a browser refuses it before the first tap
if (box.dataset.state !== 'on') return open(r.code13);
hush(); state('found'); tell('Got it'); video.pause(); // the ring closes on the bars for a moment
setTimeout(open, Math.max(calm() ? 0 : 220, 800 - (performance.now() - since)), r.code13); // a barcode read at once must not skip the picture
};
const open = async code => {
if (gone || box.dataset.state === 'idle') return;
note({ cam: 0 }); // a completed scan must not immediately scan again on Back
end(true);
try { await index(); } catch (e) { /* the next screen says so */ }
if (gone || box.dataset.state === 'idle') return;
const it = finder && finder.byCode(code);
go(at(it ? `is/${it.slug}/${it.loose.includes(code) ? `?n=${code}` : ''}` : `code/?n=${code}`), { landed: true });
};
const end = keep => {
on = false; hush();
if (s) s.stop();
s = null; light.setAttribute('aria-pressed', false);
if (!keep && box.dataset.state !== 'off') state('idle');
};
onLeave(() => { gone = true; end(true); });
function stuck(x) {
end(true);
const [head, text, steps, again, out] = whyNot(x, performance.now() - asking < 450); // no thumb is that fast: the phone did not ask
help.innerHTML = `<h2 tabindex="-1">${head}</h2><p>${text}</p>${steps.length ? `<ol>${steps.map((t, i) => `<li><b>${i + 1}</b>${t}</li>`).join('')}</ol>` : ''}
<div class="btns">${again ? '<button class="btn main" type="button" data-again>Try again</button>' : ''}${out && ANDROID ? `<a class="btn main" href="intent://${location.host}${new URL(ROOT).pathname}#Intent;scheme=https;package=com.android.chrome;end">Open in Chrome</a>` : ''}<label class="btn" for="photo">${icon('photo')}<span>${x === 'photo' || x === 'broken' ? 'Try another photo' : 'Use a photo of the barcode'}</span></label></div>
${out ? `<p class="else">For the camera, open this page in ${BROWSER}:</p><div class="copy"><span translate="no">${HERE}</span><button class="btn" type="button" data-copy-address>Copy</button></div>` : ''}`;
if (again) $('[data-again]', help).onclick = begin;
if (out) $('[data-copy-address]', help).onclick = async e => { const b = e.currentTarget; b.textContent = await copy(location.protocol + '//' + HERE) ? 'Copied' : 'Hold to copy'; setTimeout(() => { if (b.isConnected) b.textContent = 'Copy'; }, 2500); };
state('off');
note({ cam: 0 });
$('h2', help).focus({ preventScroll: true });
scrollTo(0, 0);
}
const ask = () => tell('We need your camera to read the barcode.', 'No picture leaves your phone.');
async function begin() {
if (on || gone) return;
on = true;
if (scrollY) scrollTo(0, 0);
pane.width = 0; // nothing of the last scan
tell('Opening the camera'); state('asking');
let m;
const [mod, yes] = await Promise.all([loadScan().catch(() => null), allowed()]);
if (gone || !on) return;
if (!mod) return stuck('load');
m = mod;
if (!yes) { ask(); await new Promise(r => setTimeout(r, 900)); } // read first, then the phone asks
if (gone || !on) return;
const h = await m.startScanner({
video,
onCode: found,
onState: x => {
if (gone || !on || x === 'stopped' || x === 'slow') return; // 'slow' is advisory. Keep looking and let the timed hints help.
if (x === 'asking') asking = performance.now();
else if (x === 'running') {
camera = true;
state('on'); since = performance.now(); mirror(); tell('Hold the barcode inside the ring'); note({ cam: 1 }); torch();
hush();
later = [setTimeout(() => loadAuto().catch(() => {}), 500), // ready before the first barcode is
setTimeout(() => { box.classList.add('slow'); tell('Can\u2019t read it yet', s && s.hasTorch ? 'Go a little closer, or turn on the light.' : 'Go a little closer and find more light. Tilt a shiny bag.'); seat(); }, 6000),
setTimeout(() => tell('Still nothing?', 'Type the numbers under the bars instead.'), 14000)];
}
else stuck(x);
},
});
if (gone || !on) { h.stop(); return; }
s = h;
torch();
}
const torch = () => { const has = !!(s && s.hasTorch); light.hidden = !has; light.parentNode.classList.toggle('torch', has); seat(); };
starts.forEach(b => { b.onclick = begin; });
stop.onclick = () => { end(); tell('Stopped'); $('#heard').textContent = 'Stopped'; note({ cam: 0 }); starts[starts.length - 1].focus({ preventScroll: true }); };
light.onclick = () => { const v = light.getAttribute('aria-pressed') !== 'true'; light.setAttribute('aria-pressed', v); if (s) s.torch(v); };
$('.barcode-photo', box).onclick = () => photo.click();
photo.onchange = async () => {
const f = photo.files[0];
photo.value = '';
if (!f) return;
end(true); state('asking'); tell('Reading the photo');
let r;
try { r = await (await loadScan()).decodeFile(f); } catch (e) { if (!gone && box.dataset.state === 'asking') stuck('broken'); return; }
if (gone || box.dataset.state !== 'asking') return;
if (r) found(r); else stuck('photo');
};
addEventListener('resize', seat); onLeave(() => removeEventListener('resize', seat));
return { begin, end, again: () => allowed().then(yes => { if (yes && !gone && !on && !main().classList.contains('searching')) begin(); }) }; // it opens by itself only where it has been allowed before
}
const AT_START = SITE.FREE_START ?? 3, PER_DAY = SITE.FREE_A_DAY ?? 1;
const phoneDay = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const longDay = d => new Date(`${d}T12:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
const proCookie = () => { const m = document.cookie.match(/(?:^|; )pro=(\d{4}-\d\d-\d\d)~([0-9a-f.]*)/); return m ? { until: m[1], used: m[2].split('.').filter(Boolean) } : null; };
const proKept = () => { const a = store.get('pro', null), b = proCookie(); return !a || (b && b.until > a.until) ? b : a; }; // an app new on the home screen gets the cookies and nothing else
const pro = () => { const p = proKept(); return p && p.until >= phoneDay() ? p : null; };
const tally = () => { const a = store.get('auto', null) || {}; return { first: 0, used: 0, seen: [], ...(!a.keys ? a : a.keys.length < AT_START ? { first: a.keys.length, seen: a.keys } : { first: AT_START, day: a.day, used: PER_DAY, out: a.day, seen: a.keys }) }; }; // keys: a first version kept it like that
if ((store.get('auto', null) || {}).keys) { store.set('auto', tally()); window.chips(); }
const mayAnswer = key => !!pro() || tally().seen.includes(key) || window.free().left > 0; // what was opened once stays open
function count(key) {
const a = tally(), day = phoneDay();
if (a.seen.includes(key)) return;
a.seen = [key, ...a.seen].slice(0, 400);
if (pro()) { /* nothing to count */ }
else if (a.first < AT_START) { if (++a.first === AT_START) { a.out = a.day = day; a.used = PER_DAY; } } // the daily ones begin tomorrow
else { a.used = (a.day === day ? a.used : 0) + 1; a.day = day; } // one that was not used yesterday is gone
store.set('auto', a);
window.chips();
}
const usedUp = () => (window.free().out ? `Your ${AT_START} free checks are used.` : PER_DAY === 1 ? 'Today\u2019s free check is used.' : `Today\u2019s ${PER_DAY} free checks are used.`);
const kept = () => store.get('lists', []);
function keepList(o) { store.set('lists', [o, ...kept().filter(x => x.code !== o.code)].slice(0, 40)); }
let waiting = null;
function park(w) { waiting = w; store.set('waiting', w && { ...w, day: phoneDay() }); }
const whoWaits = () => { const w = waiting || store.get('waiting', null); return w && w.to && (!w.day || Date.now() - new Date(`${w.day}T00:00`) < 7 * 864e5) ? w : null; };
function onDemand(file, make) {
let got = null, tries = 0;
const load = () => got || (got = import(at(set[file]) + (tries ? `?${tries}` : '')).then(make).catch(e => { got = null; tries++; throw e; }));
load.forget = () => { got = null; };
return load;
}
const loadAuto = onDemand('auto', m => m.makeAuto(findWords, gtin, plain)); // the list behind a barcode, and the answer from a list: { autoAnswer, foodByBarcode, cleanName }
const loadNames = onDemand('names', m => { const f = m.makeSuggest(plain); f.ours = () => (finder ? finder.items : []); return f; }); // guesses while somebody types
const keyOfText = t => 'list ' + short(t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim());
const utf = t => new TextEncoder().encode(t), hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const sha = async t => hex(await crypto.subtle.digest('SHA-256', utf(t)));
const slow = async t => hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: utf('halalornah'), iterations: 200000 }, await crypto.subtle.importKey('raw', utf(t), 'PBKDF2', false, ['deriveBits']), 256)).slice(0, 16);
const keepPro = p => {
store.set('pro', p);
document.cookie = `pro=${p.until}~${p.used.join('.')}; path=${cookiePath}; max-age=34560000; samesite=lax${location.protocol === 'https:' ? '; secure' : ''}`;
};
const ROLL = 45; // this many days a phone keeps Pro without having looked again
async function overCodes() {
const r = await fetch(at('ended.json'), { cache: 'no-store' });
if (!r.ok) throw new Error(r.status);
const all = await r.json();
if (all.v !== 1) throw new Error(all.v);
return all.ended;
}
function rolled(p, over) {
const ends = p.used.some(k => !over[k]) ? '' : p.used.map(k => over[k]).sort().pop() || '', d = new Date();
d.setDate(d.getDate() + ROLL);
return { ...p, until: ends || phoneDay(d), ends, asked: phoneDay() };
}
async function askAgain() {
const due = () => { const p = proKept(); return SITE.PRO_RENEWS && p && p.used && p.used.length && p.asked !== phoneDay() ? p : null; };
if (!due()) return false;
let over;
try { over = await overCodes(); } catch (e) { return false; }
const p = due(); // a code may have come in meanwhile
if (!p) return false;
keepPro(rolled(p, over));
window.chips();
return true;
}
const showCode = c => (/^[YM][0-9A-F]{10}$/.test(c) ? `${c[0]}-${c.slice(1, 6)}-${c.slice(6)}` : c);
async function useCode(typed) {
const all0 = String(typed).toUpperCase().replace(/[^A-Z0-9]/g, ''), raw = (all0.match(/[YM][0-9A-FOIL]{10}$/) || all0.match(/[YM][0-9A-FOIL]{10}/) || [all0])[0], code = raw.replace(/O/g, '0').replace(/[IL]/g, '1');
if (!code) return { wrong: 'Type the code from your email.' };
let key, hand;
try { key = await slow(code); hand = await sha(`halalornah:${raw}`); }
catch (e) { return { wrong: 'This browser cannot check a code. Open the page in Safari or Chrome.' }; }
const old = proKept(), used = (old && old.used) || [];
if (used.includes(key) && !SITE.PRO_RENEWS) return old.until >= phoneDay() ? { until: old.until } : { wrong: `This code ran until ${longDay(old.until)}.` };
const own = (SITE.PRO_CODES || []).find(x => x.hash && x.hash.length > 15 && (hand.startsWith(x.hash) || key === x.hash)); // handed out by hand
let days = own ? own.days : 0;
if (!days) {
let all;
try {
const r = await fetch(at('codes.json'), { cache: 'no-store' });
if (!r.ok) throw new Error(r.status);
all = await r.json();
if (all.v !== 2) throw new Error(all.v);
} catch (e) { return { wrong: 'Connect once so we can check your code.', offline: true }; }
const plan = code.length === 11 && all.plans[code[0]];
if (plan && plan.hashes.includes(key)) days = plan.days;
}
if (!days) return { wrong: 'We don\u2019t know this code. Compare it with your email once more, or write to us:', help: true };
if (SITE.PRO_RENEWS) {
let over = null;
try { over = await overCodes(); } catch (e) { /* asked once more with the next opening */ }
if (over && over[key] && over[key] < phoneDay()) return { wrong: `This code ran until ${longDay(over[key])}.` };
const p = rolled({ used: [...used.filter(k => k !== key), key], code: showCode(code) }, over || {});
if (!over) p.asked = '';
keepPro(p);
return { until: p.until, ends: p.ends };
}
const d = old && old.until > phoneDay() ? new Date(`${old.until}T12:00`) : new Date(); // a second code adds its days to what is left
d.setDate(d.getDate() + days);
const p = { until: phoneDay(d), used: [...used, key], code: showCode(code) };
keepPro(p);
return { until: p.until };
}
const SHAPE = SITE.RING, TAU = Math.PI * 2;
const NOT_FOOD = /^\s*(?:contains?\s*:|(?:may|might) (?:also )?contain|contains (?:milk|soy|wheat|eggs?|peanuts?|tree nuts?|almonds?|coconut)\b(?! ?fat| ?powder| ?solids| ?oil)|allergen|manufactured|made (?:in|on)|produced|processed (?:in|on)|packaged|packed|distributed)/i;
const STAR = /^\s*\*+ ?(?:(?:(?:certified )?organic(?:ally)?(?: ingredients?| produced| grown)?|dried|dehydrated|non[- ]?gmo)\s*$|ingredients? (?:not|in)|one of|rainforest|fair ?trade|certified|adds?|trivial|dietary|refers|denotes|indicates|means|not |less than|contains|contributes|percent|daily|the |this |these |made |phenyl|sodium caseinate is)/i; // what a star means. After a comma any other word with one is an ingredient: *CANE SUGAR
const OPEN = /(?:\bless(?: of)?|% of|\bfollowing(?: ingredients)?|\beach of)\s*:?\s*$/i; // "2% or less of (salt, sugar)": these brackets hold more ingredients
function parts(text) { // where each ingredient begins and ends: commas outside of brackets
const split = deep => {
const out = [];
let depth = 0, s = 0, note = false, nest = [];
for (let i = 0; i <= text.length; i++) {
const c = text[i];
if (c && '([{'.includes(c)) { nest.push(OPEN.test(text.slice(s, i)) ? 0 : 1); depth += nest[nest.length - 1]; }
else if (c && ')]}'.includes(c)) depth -= nest.pop() || 0;
const stop = i === text.length || ('.;'.includes(c) && !(deep && depth) && !(text[i + 1] || '').trim());
if (stop || ((deep || !depth) && ',;'.includes(c) && !(c === ',' && /\d/.test(text[i - 1] || '') && /\d/.test(text[i + 1] || '')))) {
const x = text.slice(s, i);
note = note || NOT_FOOD.test(x) || (/^\s*\*/.test(x) && (text[s - 1] === '.' || STAR.test(x)));
if (!note && /[A-Za-z]/.test(x)) out.push([s, i]);
note = note && !stop; s = i + 1;
}
}
return out;
};
const got = split(false);
return got.length > 3 || text.split(',').length < 4 ? got : split(true);
}
const spot = (a, r) => `${(195 + Math.sin(a) * r).toFixed(1)} ${(221 - Math.cos(a) * r).toFixed(1)}`;
const arc = (a, b, r) => `M${spot(a, r)}A${r} ${r} 0 ${Math.abs(b - a) > Math.PI ? 1 : 0} ${b > a ? 1 : 0} ${spot(b, r)}`;
const tickAt = (a, l) => `M${spot(a, 156)}L${spot(a, 156 + l)}`;
const capsule = (a, l) => `<rect x="192.3" y="${(221 - 156 - l).toFixed(1)}" width="5.4" height="${l}" rx="2.7" transform="rotate(${(a * 360 / TAU).toFixed(1)} 195 221)"/>`; // a tick that is only an outline
function lead(a, word) {
word = word.toUpperCase();
const wide = z => [...word].reduce((n, c) => n + (SHAPE.caps[c] || 700), 0) / 1000 * z, BIG = Math.min(21, 21 * 344 / Math.max(1, wide(21)));
let size = BIG, w = wide(size) + 1;
const x = 195 + Math.sin(a) * 192, y = 221 - Math.cos(a) * 192, up = Math.cos(a) >= 0, right = Math.sin(a) >= -.001, level = up ? Math.min(33, y) : 433;
let turn = up && Math.abs(Math.cos(a)) > .02 ? x + Math.abs(y - level) * Math.abs(Math.tan(a)) * (right ? 1 : -1) : x, s, end; // below the ring it drops straight down
turn = right ? Math.min(turn, 370) : Math.max(turn, 20);
const room = Math.max(374 - turn - 4, turn - 4 - 6);
if (!up && w > room) { size *= (room - 1) / (w - 1); w = room; } // below the ring the word has only one side of its line, so a long one gets smaller
if (turn + 4 + w <= 374.01) { s = turn + 4; end = s + w; } else if (up) { s = 374 - w; end = 374; } else s = end = turn - 4 - w;
const f = v => v.toFixed(1), d = up && s < turn - 4 ? `M${f(x)} ${f(y)}L${f(turn)} ${f(level)}M${f(s)} ${f(level)}H${f(Math.max(end, turn))}` : `M${f(x)} ${f(y)}L${f(turn)} ${f(level)}H${f(end)}`;
return `<path class="lead" pathLength="1" d="${d}"/><text data-a="${a.toFixed(3)}" x="${f(s)}" y="${f(level - 8)}" font-size="${f(size)}">${esc(word)}</text>`;
}
function outline(a, n, hits, word) {
const at0 = n && hits.length ? TAU * hits[0] / n : 0, both = (x, y) => arc(x, y, 154) + arc(x, y, 147);
let quiet = '', lit = '';
const groups = Array(Math.min(8, n)).fill('');
for (let i = 0; i < n; i++) if (!hits.includes(i)) groups[Math.floor(i * groups.length / n)] += tickAt(TAU * i / n, 25 - 17.5 * (i / n) ** .62);
const ticks = `<g class="ticks">${groups.map((d, k) => (d ? `<path style="--n:${k}" d="${d}"/>` : '')).join('')}</g>`;
if (a === 'halal') lit = `<circle class="thin" cx="195" cy="221" r="154"/><circle class="thin" cx="195" cy="221" r="147"/>${ticks}`;
else if (a === 'depends') { quiet = `<path class="dash" d="${arc(at0 - TAU / 4, at0 + TAU / 4, 150.5)}"/>${ticks}`; lit = `<path class="thin" d="${both(at0 + TAU / 4, at0 + TAU * .75)}"/>`; }
else quiet = `<path class="thin" d="${both(at0 + .15, at0 + TAU - .15)}"/>${ticks}`;
if (a !== 'halal') lit += hits.slice(0, 5).map((i, k) => capsule(TAU * i / n, k ? 25 : 31)).join('') + (word && hits.length ? lead(at0, word) : '');
return `<svg class="ring" viewBox="0 0 390 440" aria-hidden="true">${quiet}</svg><svg class="ring lit" viewBox="0 0 390 440" aria-hidden="true">${lit}</svg>`;
}
const letters = a => `<svg class="letters" viewBox="0 0 ${SHAPE[a][0]} ${SHAPE[a][1]}" aria-hidden="true">${Array.from({ length: SHAPE[a][2] }, (_, i) => `<use href="#w-${a}-${i}" style="--n:${i}"/>`).join('')}</svg>`;
function barsOf(code) { // the bars of this very number, drawn from its digits
const L = '0001101 0011001 0010011 0111101 0100011 0110001 0101111 0111011 0110111 0001011'.split(' '), P = 'LLLLLL LLGLGG LLGGLG LLGGGL LGLLGG LGGLLG LGGGLL LGLGLG LGLGGL LGGLGL'.split(' ');
const R = x => x.replace(/./g, b => 1 - b), G = x => [...R(x)].reverse().join(''), d = [...code].map(Number);
const bits = '101' + d.slice(1, 7).map((x, i) => (P[d[0]][i] === 'L' ? L[x] : G(L[x]))).join('') + '01010' + d.slice(7).map(x => R(L[x])).join('') + '101';
let out = '';
for (const m of bits.matchAll(/1+/g)) out += `M${m.index} 0h${m[0].length}v60h-${m[0].length}Z`;
return `<svg class="bars" viewBox="0 0 95 60" preserveAspectRatio="none" fill="currentColor" aria-hidden="true"><path d="${out}"/></svg>`;
}
const SIGN = '<svg class="sign" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" aria-hidden="true"><path d="M12 12C9.9 9.1 8.2 7.8 6.2 7.8a4.2 4.2 0 0 0 0 8.4c2 0 3.7-1.3 5.8-4.2s3.8-4.2 5.8-4.2a4.2 4.2 0 0 1 0 8.4c-2 0-3.7-1.3-5.8-4.2Z"/></svg>';
const BRAND = () => `<div class="brandline"><a class="logo" href="${ROOT}" aria-label="Halal or Nah, start page"><svg class="mark" aria-hidden="true"><use href="#m-logo"/></svg><svg class="words" aria-hidden="true"><use href="#m-words"/></svg></a><a class="chip" href="${ROOT}pro/">${SIGN}<span>Get Pro</span></a></div>`;
const plainCode = n => n.replace(/^0+(?=\d{12}$)/, '');
const CREDIT = '<p class="small credit">Contains information from <a href="https://world.openfoodfacts.org/" target="_blank" rel="noopener">Open Food Facts</a>, which is made available here under the <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener">Open Database License (ODbL)</a>.</p>';
function lightUp(text, hits) { // the text as it came, the deciding words lit
let out = '', at0 = 0;
for (const h of [...hits].sort((a, b) => a.start - b.start)) if (h.start >= at0) { out += `${esc(text.slice(at0, h.start))}<mark>${esc(text.slice(h.start, h.end))}</mark>`; at0 = h.end; }
return out + esc(text.slice(at0));
}
const NOT_OURS = 'Automatic answer. We haven\u2019t checked this one ourselves yet.';
const askUrl = o => `${ROOT}ask/?${o.code ? `code=${o.code}` : 'paste=1'}${o.name ? `&name=${encodeURIComponent(o.name.slice(0, 80))}` : ''}`;
function placeOf(text, word, k, n) { // "Gelatin is ingredient 3 of 12." The same sentence as in src/views.py
const [a, b] = parts(text)[k], [, head, rest] = text.slice(a, b).trim().match(/^([^([{]*)([\s\S]*)$/), is = /,| and |[^s\u2019']s$/i.test(word) ? 'are' : 'is';
const name = word[0].toUpperCase() + (word === word.toUpperCase() || word === word.toLowerCase() ? word.slice(1).toLowerCase() : word.slice(1));
if (head.toLowerCase().includes(word.toLowerCase()) || !rest) return `${name} ${is} ingredient ${k + 1} of ${n}.`;
const h = head.replace(/^.*?%\s*(?:or less\b\s*)?(?:of(?: the following)?\b)?/i, '').replace(/\s+/g, ' ').replace(/^[ :\u2013-]+|[ :\u2013-]+$/g, '').toLowerCase();
return `${name} ${is} inside ingredient ${k + 1} of ${n}${h.length > 2 && h.length < 38 ? `: ${h}` : ''}.`;
}
function autoScreen(o, r) {
const a = GO[r.answer], where = parts(o.text), n = where.length, hits = [], at0 = new Map(), word = r.deciders[0] && r.deciders[0].start > -1 ? r.deciders[0].word : ''; // start -1: this word stands only in the name
for (const d of r.deciders) {
const k = where.findIndex(([s, e]) => s <= d.start && d.start < e);
if (k > -1) { if (!hits.includes(k)) hits.push(k); if (!at0.has(d.word.toLowerCase())) at0.set(d.word.toLowerCase(), k); }
else if (d === r.deciders[0]) break; // the word on the ring has no place in the count: no number of another word beside it
}
const m = main();
m.className = `answer auto is-${a}${o.back ? '' : ' fresh'}`;
page.classList.remove('two'); // the bar is back after "Did we get the whole list?"
$$('.dock a').forEach(x => x.removeAttribute('aria-current'));
const title = o.name || (o.code ? `Barcode ${plainCode(o.code)}` : 'Your list');
document.title = `${title}: automatic answer | Halal or Nah`;
const day = o.date ? new Date(`${o.date}T12:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';
const from = o.from ? `Ingredients from <a href="${esc(o.from.url)}" target="_blank" rel="noopener">${esc(o.from.label)}</a>, read ${day}.` : o.source === 'off' ? `Typed in by people at Open Food Facts.${day ? ` Last changed there on ${day}.` : ''}` : o.source === 'usda' ? `From the public food list of the US government${day ? `, ${day}` : ''}.` : o.sure ? 'The list you gave us and compared with your pack, read on this phone.' : 'The list you gave us, read on this phone.';
const seen = new Set(), why = r.deciders.filter(d => { const k = d.word.toLowerCase(); return !seen.has(k) && seen.add(k); }), long = o.text.length > 330;
const next = { halal: 'Good to go by its list. What else is in the cart?', haram: 'Leave it on the shelf and try the one next to it.', likely: 'Leave it on the shelf and try the one next to it.', depends: 'Take one with a clear answer, or ask us to check this one.' }[a];
m.innerHTML = `<header class="field"><div class="wrap">${BRAND()}<p class="origin">Automatic answer</p><div class="stage">${outline(a, n, hits, word)}<div class="mid">${o.code ? `${barsOf(o.code)}<b>${plainCode(o.code)}</b>` : `<strong>${n}</strong><b>${n === 1 ? 'ingredient' : 'ingredients'} read</b>`}</div></div>
<h1 class="title" tabindex="-1"><span class="word">${letters(a)}<span class="vh">${SAY[a]}: </span></span><span class="name" translate="no">${litName(title, r.deciders)}${o.size ? `<span class="size">${esc(o.size)}</span>` : ''}</span></h1></div></header>
<div class="wrap body"><p class="why">${esc(r.line)}</p>${word && a !== 'halal' && hits.length ? `<p class="place">${esc(placeOf(o.text, word, hits[0], n))}</p>` : ''}${r.note ? `<p class="truth">${esc(r.note)}</p>` : ''}${o.differs ? '<p class="truth"><strong>Packs with this name differ.</strong> Scan the barcode of yours to be sure.</p>' : ''}
<details class="means"><summary>${NOT_OURS} <u>What does this mean?</u></summary><p>${SITE.MEANS[a]}</p><p>Automatic: worked out by our rules from ${o.source ? 'a public ingredient list' : 'the list you gave us'}. We have not read this pack ourselves.</p></details>
<div class="shortcuts keepit"><a href="#label-h" class="btn">${icon('type')}<span>Read label</span></a><button class="btn" type="button" data-share>${icon('share')}<span>Share</span></button></div>${left(a)}
<section class="label" aria-labelledby="label-h">${why.length ? `<h2>What decides it</h2><dl class="marked">${why.map(d => `<div><dt><mark>${esc(d.word)}</mark>${at0.has(d.word.toLowerCase()) ? `<span> Ingredient ${at0.get(d.word.toLowerCase()) + 1} of ${n}</span>` : ''}</dt><dd>${esc(d.why)}</dd></div>`).join('')}</dl>` : ''}<header><h${why.length ? 3 : 2} id="label-h">Ingredients</h${why.length ? 3 : 2}><p>Not read by us</p></header><p class="print${o.text.length > 560 ? ' long' : ''}${long ? ' cut' : ''}" id="print">${lightUp(o.text, r.deciders)}</p>${long ? `<button class="btn whole" type="button" data-whole-list aria-controls="print">Show all ${n} ingredients</button>` : ''}<div class="source"><p>${from} Your pack may differ. Trust your pack.</p>${o.source === 'off' ? `<a href="https://world.openfoodfacts.org/product/${o.code}" target="_blank" rel="noopener">See this entry</a>` : ''}</div></section>
<section class="part whatnow"><h2>What now?</h2><p class="soft">${next}</p><a class="btn main wide" href="${ROOT}scan/">${icon('bars')}<span>Scan the next one</span></a>${o.again ? '<button class="btn wide" type="button" data-again>Change the list</button>' : ''}<a class="btn wide" href="${askUrl(o)}">Ask us to check it</a>${a === 'halal' ? '' : `<a class="btn wide" href="${ROOT}swaps/">See certified halal swaps</a>`}<div class="keepit"><button class="btn" type="button" data-share>${icon('share')}<span>Share</span></button></div></section>
<p class="truth">This is a label check, not a halal certificate.</p>
${o.source ? `<p class="after"><a class="btn wide" href="${ROOT}label/${o.code ? `?n=${o.code}` : ''}"${o.name ? ` data-carry="${esc(o.name)}"` : ''}>My pack lists something else</a></p>` : ''}${o.source === 'off' || (o.from && /openfoodfacts\.org/.test(o.from.url)) ? CREDIT : ''}</div>`;
if (o.source && a === 'halal') {
m.classList.add('reference');
$('.why', m).insertAdjacentHTML('afterend', '<p class="yourpack">Recipes change. Compare this list with your pack.</p>');
$('.whatnow .soft', m).textContent = 'Check the ingredients on your pack before you decide.';
}
Object.assign(m.dataset, { name: title, tell: `Is ${title} halal? Check the ingredient list on your pack for an automatic answer.` });
window.chips(m);
replay(m);
if (whoWaits()) park(null);
window.seat(m);
useful(o.code || o.text);
if (!o.back) tip();
$('h1', m).focus({ preventScroll: true });
scrollTo(0, o.y || 0);
if (o.again) $('[data-again]', m).onclick = o.again;
}
function litName(name, ds) { // a word that decides it and stands only in the name is lit there
for (const d of ds) if (d.start < 0) { const i = name.toLowerCase().indexOf(d.word.toLowerCase()); if (i > -1) return `${esc(name.slice(0, i))}<mark>${esc(name.slice(i, i + d.word.length))}</mark>${esc(name.slice(i + d.word.length))}`; }
return esc(name);
}
const NEXT = { halal: 'What\u2019s next in the cart?', haram: 'Find one you can have.', likely: 'Try the one next to it.', depends: 'Want a clearer one?' }; // the same as in src/views.py
function left(a) { // what somebody wants right after this answer, and what is left of the free checks
if (pro()) return '';
const f = window.free(), n = f.left;
return `<a class="procard strip" href="${ROOT}pro/"><span class="txt"><b>${NEXT[a]}</b><i>${n ? `${n} free ${n === 1 ? 'check' : 'checks'} left${f.start ? '' : ' today'}.` : usedUp()} Pro has no limit.</i></span><span class="btn gold">Get Pro</span></a>`;
}
const WHERE = `<figure class="where"><svg viewBox="0 0 340 124" aria-hidden="true"><rect class="bag" x="1" y="1" width="338" height="122" rx="16"/><g class="facts"><rect x="18" y="17" width="88" height="90" rx="3"/><path d="M25 42h74M25 57h74M25 68h50M25 79h74M25 90h58"/><path class="fat" d="M25 34h74"/><text x="25" y="29">Nutrition Facts</text></g><g class="list"><text x="136" y="41">INGREDIENTS:</text><path d="M258 36h48M136 54h158M136 68h170M136 82h92"/></g><path class="mark" d="M122 34V28a8 8 0 0 1 8-8h6M306 20h6a8 8 0 0 1 8 8v6M320 84v6a8 8 0 0 1-8 8h-6M136 98h-6a8 8 0 0 1-8-8v-6"/></svg><figcaption>Look on the back, by the nutrition facts.</figcaption></figure>`;
const TICK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500 10 17.500 19 7"/></svg>';
async function code(o0 = {}) {
const m = main(), asked = new URLSearchParams(location.search), n = gtin(asked.get('n') || ''), q = n ? '' : (asked.get('q') || '').trim().slice(0, 80), key = n || `name ${plain(q)}`;
if (!n && q.length < 3) return go(at('?find'), { replace: true, find: true });
let gone = false, stop = new AbortController(), turn = 0;
onLeave(() => { gone = true; stop.abort(); });
const step = ({ text }) => { // a line stands here once it has really begun, and gets its tick when the next one begins
const list = $('.trail', m);
if (!list || $$('li', list).some(x => x.textContent === text)) return;
$$('li', list).forEach(x => { x.className = 'done'; });
list.insertAdjacentHTML('beforeend', `<li class="now"><i>${TICK}</i>${esc(text)}</li>`);
};
const wait = () => {
m.className = 'answer auto looking';
m.innerHTML = `<header class="field"><div class="wrap">${BRAND()}<div class="stage"><svg class="ring" viewBox="0 0 390 440" aria-hidden="true"><circle class="thin" cx="195" cy="221" r="151"/><circle class="sweep" cx="195" cy="221" r="166" pathLength="48" stroke-dasharray=".16 .84"/></svg><span class="tour"></span><div class="mid">${n ? `${barsOf(n)}<b>${plainCode(n)}</b>` : icon('check')}</div></div><h1 class="title" tabindex="-1"><span class="name">${q ? `Looking up ${nm(q)}` : 'Looking it up for you'}</span></h1><ol class="trail" aria-live="polite"></ol><div class="btns hold"><button class="btn" type="button" data-cancel>Cancel</button><button class="btn" type="button" data-list hidden>Scan its list</button></div></div></header>`;
step({ text: 'Checking our lists' });
$('[data-cancel]', m).onclick = () => { turn++; stop.abort(); if (history.state && history.state.in) history.back(); else go(ROOT, { replace: true }); };
$('[data-list]', m).onclick = () => { turn++; stop.abort(); type('Scan its ingredient list', 'You get the answer right away.', { again: look, name: q }); };
$('h1', m).focus({ preventScroll: true });
};
const type = (head, text, o = {}) => { // no answer: what is known, where the list stands, and the box for it
m.className = 'page typed';
m.innerHTML = `<header class="top"><div class="wrap">${BRAND()}<h1 tabindex="-1">${head}</h1><p class="lead">${text}</p></div></header><div class="wrap body">${WHERE}${LIST_FORM}${pro() ? '' : '<p class="soft after">This did not use a free check.</p>'}
<section class="part"><h2>${n ? `Barcode ${plainCode(n)}` : 'Or scan its barcode'}</h2><div class="btns stack">${o.again ? '<button class="btn wide" type="button" data-look>Look it up again</button>' : ''}<a class="btn wide" href="${ROOT}scan/">${icon('bars')}<span>${n ? 'Scan another one' : 'Scan a barcode'}</span></a>${n ? `<a class="btn wide" data-find href="${ROOT}?find">${icon('check')}<span>Search by name</span></a>` : ''}<a class="btn wide" href="${askUrl({ code: n, name: o.name })}">Ask us to check it</a></div></section>${similar(o.name)}${o.credit ? CREDIT : ''}</div>`;
window.chips(m);
listForm({ code: n, name: o.name, front: o.front });
if (o.again) $('[data-look]', m).onclick = o.again;
scrollTo(0, 0);
$('h1', m).focus({ preventScroll: true });
};
const similar = name => {
if (!finder || !name) return '';
const s = finder.find(name, 3).filter(it => plain(name).includes(it.tokens[0]));
return s.length ? `<section class="part"><h2>Similar ones we have checked</h2><p>Another flavor or size can have another list.</p><ul class="rows">${s.map(it => row(it)).join('')}</ul></section>` : '';
};
wait();
try { await index(); } catch (e) { /* offline and never loaded: carry on */ }
if (gone) return;
const mine = n && finder && finder.byCode(n); // our own answer always comes first
if (mine) return go(at(`is/${mine.slug}/${mine.loose.includes(n) ? `?n=${n}` : ''}`), { replace: true });
const takenBack = name => { const slug = finder && finder.taken(n, name); if (slug) go(at(`is/${slug}/`), { replace: true }); return !!slug; }; // no automatic answer in the place of one we took back
if (takenBack(q)) return;
const list = f => (f.ingredients || '').replace(/^(?:ingredients?|made of)\s*:\s*/i, '').trim(), front = f => [f.brand, f.name].filter(Boolean).join(' ');
async function look() {
const mine = ++turn, over = () => gone || mine !== turn, began = Date.now();
stop = new AbortController();
wait();
const hold = () => { if (!over()) $('.hold', m).classList.add('on'); }, slow = [setTimeout(hold, 900), setTimeout(() => { if (!over()) $('[data-list]', m).hidden = false; }, 2500)];
const engine = await loadAuto().catch(() => null), had = kept().find(x => x.code === key);
const close = () => slow.forEach(clearTimeout);
if (over()) return close();
if (!engine) { close(); return type('No signal', 'We could not load what works out the answer. Try again when you have signal.', { again: look, name: q }); } // only on a very first visit
const read = f => (f ? engine.autoAnswer(list(f), front(f), { whole: f.source !== 'look' || !!f.whole }) : { answer: null }); // the entries in our own files are whole
const young = had && had.source === 'look' && Date.now() - new Date(`${had.date}T00:00`) < 7 * 864e5; // looked up this week: once is enough
let f = had && (o0.back || navigator.onLine === false || young) ? had : null, r = read(f);
if (!r.answer && n) { f = await engine.foodByBarcode(n, { own: true }); r = read(f); }
if (over()) return close();
if (!r.answer) { // on none of our lists, or its entry is no use
hold();
const x = await engine.research({ sameOriginOnly: true, barcode: n, name: f ? front(f) : q, onStep: s => { if (!over()) step(s); }, signal: stop.signal });
if (over() || x.status === 'cancelled') return close();
const found = x.status === 'found' && { name: x.name, brand: x.brand, ingredients: x.ingredients, source: 'look', from: x.source, date: x.readOn > phoneDay() ? phoneDay() : x.readOn, whole: x.whole }, use = [found, had].find(y => y && read(y).answer);
if (!use) { close(); return nothing(x, f, engine); }
f = use; r = read(f);
}
close();
const { name, size } = f.title ? { name: f.title, size: f.size } : engine.cleanName(f.name, f.brand), text = list(f);
if (takenBack(`${front(f)} ${name}`)) return;
const keep = () => keepList({ code: key, name: f.name, brand: f.brand, title: name, size, ingredients: f.ingredients, source: f.source, date: f.date, ...(f.from ? { from: f.from, whole: f.whole } : {}) });
if (f.source === 'look') keep(); // nobody waits for the same look-up twice, also after paying
if (!mayAnswer(key)) { park({ to: `code/${location.search}`, name, n: parts(text).length, code: n }); return go(at('pro/?full'), { replace: true }); } // only when there really is an answer behind it
count(key); keep();
const show = () => { if (!over()) autoScreen({ text, code: n, name, size, source: f.source, from: f.from, date: f.date, differs: asked.has('differs'), back: o0.back, y: o0.y }, r); };
if (o0.back) return show();
setTimeout(() => { if (!over()) move('land', show); }, Math.max(0, 620 - (Date.now() - began))); // the light runs around once, never a flash
}
function nothing(x, f, engine) { // never a dead end: the list on the pack always works
const name = f ? f.title : x.name ? engine.cleanName(x.name, x.brand).name : q, off = x.status === 'offline', busy = x.status === 'busy';
const o = { name, front: f ? front(f) : [x.brand, x.name].filter(Boolean).join(' ') || q, credit: !f && !!x.name && !!x.source && /openfoodfacts/.test(x.source.url) }, who = name ? ` for <strong>${nm(name)}</strong>` : '';
if (off) { type('No signal', 'We can\u2019t look it up right now. The list on your pack works without signal.', { ...o, again: look }); const back = () => { const b = $('#paste'); if (b && !b.value.trim() && document.activeElement !== b) look(); }; addEventListener('online', back, { once: true }); onLeave(() => removeEventListener('online', back)); return; } // a list somebody is typing is never wiped away
type('Scan its ingredient list', busy ? { tries: 'That was a lot at once. Try again in a minute. The list on your pack works right away.', time: `Looking it up took too long. The list on your pack works right away.` }[x.why] || 'We can\u2019t look it up right now. The list on your pack works right away.'
: x.status === 'found' ? `The list we found${who} is not clear enough for an answer. The one on your pack is all we need.` : `We couldn\u2019t find a list${who}. The one on your pack is all we need.`, { ...o, again: busy ? look : null });
}
look();
}
const LIST_FORM = `<form class="paste"><div class="over"><label for="paste">Type or scan the ingredient list</label><button class="tiny" type="button" data-paste hidden>Paste</button><button class="tiny" type="button" data-clear hidden>Clear</button></div><textarea id="paste" rows="4" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${IOS ? 'Tap here twice, then choose Scan Text' : ANDROID ? 'Tap here, then the scan button of your keyboard' : 'Sugar, corn syrup, palm oil'}" aria-describedby="paste-how"></textarea>
<p class="hint" id="paste-how">${IOS ? 'Tap the box, tap it again, choose Scan Text. Then point at the list, with the word \u201cIngredients\u201d in view.' : ANDROID ? 'Tap the box, then the scan button of your keyboard. Then point at the list, with the word \u201cIngredients\u201d in view.' : 'Type the list, or paste it.'}</p>
<div class="list-photo"><button type="button" class="btn wide" data-image hidden>${icon('photo')}Read a label photo</button><input type="file" accept="image/*" hidden data-file><details><summary>Have a photo already?</summary><p>Open it in Photos. Select the ingredient text, copy it and paste it above. If your phone can’t select text, type the list.</p></details></div>
<p class="read" hidden></p><button class="btn main wide" type="submit">Get the answer</button><button class="btn wide" type="button" data-afresh hidden>${IOS || ANDROID ? 'Scan it again' : 'Start again'}</button><p id="paste-say" role="alert"></p></form>`;
function clear(el) { // what we just wrote must not hide under the dock or behind the keyboard
const d = $('.dock'), v = window.visualViewport, end = Math.min(d && d.getClientRects().length ? d.getBoundingClientRect().top : innerHeight, v ? v.offsetTop + v.height : innerHeight);
const over = el.getBoundingClientRect().bottom + 14 - end;
if (over > 0) scrollBy({ top: over, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
function listForm(o) {
const form = $('.paste'), box = $('#paste'), say = $('#paste-say'), pasteB = $('[data-paste]', form), clearB = $('[data-clear]', form);
const choose = $('[data-image]', form), file = $('[data-file]', form);
const canPaste = !!(navigator.clipboard && navigator.clipboard.readText);
const tidy = () => { if (window.TextDetector && window.createImageBitmap) choose.hidden = !!box.value.trim(); clearB.hidden = !box.value.trim(); pasteB.hidden = !canPaste || !clearB.hidden; say.textContent = ''; };
const tell = t => { say.textContent = t; clear(say); };
const read = $('.read', form), yes = $('[type=submit]', form), afresh = $('[data-afresh]', form), asks = () => form.matches('.asks');
let was = null;
const words = () => {
const t = box.value.trim(), all = parts(t).map(([s, e]) => t.slice(s, e).replace(/^\s*(?:ingredients?|made of)\s*:\s*/i, '').trim()), gap = /([^,;]{2,40}?)\s*[,;]\s*[,;]/.exec(t), one = x => esc(x.length > 32 ? `${x.slice(0, 30).trim()}\u2026` : x);
read.innerHTML = all.length ? `<b>${all.length} ${all.length === 1 ? 'ingredient' : 'ingredients'}</b>${all.length > 1 ? `, from ${one(all[0])} to ${one(all[all.length - 1])}` : ''}.${gap ? ` <strong>Is a word missing after ${one(gap[1].trim())}?</strong>` : ''}` : '';
box.style.height = ''; box.style.height = `${box.scrollHeight + 8}px`; // every word is in view
};
const turned = () => { if (asks()) words(); };
addEventListener('resize', turned); onLeave(() => removeEventListener('resize', turned));
const askWhole = on => {
const h = $('h1'), lead = $('.lead'), tag = $('label', form);
if (on) { was = [h.innerHTML, lead.innerHTML, tag.textContent]; h.textContent = 'Did we get the whole list?'; lead.textContent = 'Compare it with your pack, from the first word to the last. A shiny spot can hide a word.'; tag.textContent = 'Tap a word to correct it'; }
else { [h.innerHTML, lead.innerHTML, tag.textContent] = was; box.style.height = ''; }
form.classList.toggle('asks', on); main().classList.toggle('compare', on); page.classList.toggle('two', on); // only two buttons now, so the bar goes too
read.hidden = afresh.hidden = !on;
yes.textContent = on ? 'Yes, that\u2019s all of it' : 'Get the answer';
if (on) { words(); scrollTo(0, 0); h.focus({ preventScroll: true }); }
};
onLeave(() => page.classList.remove('two'));
afresh.onclick = () => { askWhole(false); box.value = ''; seenBy = false; had = 0; tidy(); note({ paste: '' }); box.focus(); };
let seenBy = false, had = 0; // many letters at once and not pasted: the phone's keyboard read them from a photo
box.oninput = e => { const n = box.value.length; if (!box.value.trim()) seenBy = false; else if (n - had > 12 && !/paste/i.test(e.inputType || 'paste')) seenBy = true; had = n; tidy(); if (asks()) words(); note({ paste: box.value }); };
clearB.onclick = () => { box.value = ''; tidy(); note({ paste: '' }); box.focus(); };
pasteB.onclick = async () => {
try { const x = await navigator.clipboard.readText(); if (x.trim()) { box.value = x; tidy(); note({ paste: x }); $('[type=submit]', form).focus({ preventScroll: true }); } else tell('There is nothing to paste yet.'); }
catch (e) { box.focus(); tell('Touch and hold the box, then tap Paste.'); }
};
if (window.TextDetector && window.createImageBitmap) {
choose.onclick = () => file.click();
file.onchange = async () => {
const photo = file.files[0], before = box.value;
file.value = '';
if (!photo) return;
let bitmap;
choose.disabled = true;
try {
bitmap = await createImageBitmap(photo);
const blocks = await new TextDetector().detect(bitmap);
const text = blocks.map(x => x.rawValue).join(' ').trim();
if (!text) throw new Error('empty');
if (!box.isConnected || before !== box.value || asks()) return;
box.value = text;
box.dispatchEvent(new Event('input'));
seenBy = true;
box.focus();
tell('Compare every word with your pack before you continue.');
} catch {
if (box.isConnected) tell('Couldn’t read the photo. Try copying the words from Photos or type the list.');
} finally {
if (bitmap) bitmap.close();
choose.disabled = false;
}
};
}
loadAuto().catch(() => { /* asked again when it is needed */ });
let pending = false;
yes.onclick = e => { if (asks() && e.detail > 1) e.preventDefault(); }; // a double click is not consent
form.onsubmit = async e => {
e.preventDefault();
if (pending) return;
pending = true;
const confirming = asks(), before = box.value;
const engine = await loadAuto().catch(() => null);
pending = false;
if (!box.isConnected || before !== box.value || confirming !== asks()) return;
if (!engine) return tell('We need signal once to work this out. Try again when you have some.');
const text = box.value.trim(), w = whoWaits(), sure = confirming || !!(w && w.sure && w.text === text && w.code === o.code && w.name === o.name); // sure: a person has compared it with the pack
const r = engine.autoAnswer(text, o.front || o.name || '', { whole: sure || !seenBy }), key = o.code || keyOfText(text);
if (!r.answer) { if (asks()) askWhole(false); box.focus({ preventScroll: true }); tell(r.line); return; }
if (!sure && (r.answer === 'HALAL' || !mayAnswer(key))) { box.blur(); pending = true; return move('on', () => { pending = false; if (box.isConnected && box.value === before) askWhole(true); }); } // with no free check left everybody is asked, so the question gives nothing away
if (!mayAnswer(key)) { park({ to: `label/${o.code ? `?n=${o.code}` : ''}`, name: o.name || '', n: parts(text).length, code: o.code, text, sure }); return go(at('pro/?full')); }
box.blur();
lastPaste = text;
count(key);
move('on', () => { if (box.isConnected) autoScreen({ text, code: o.code, name: o.name, source: '', sure, again: () => { giveBack = text; carried = o.name || ''; go(location.href, { replace: true }); } }, r); });
};
let came = '';
try { came = sessionStorage.getItem('halal-or-nah label') || ''; sessionStorage.removeItem('halal-or-nah label'); } catch (e) { /* nothing came along */ }
const keep = came || giveBack || (history.state && history.state.paste);
giveBack = '';
if (keep) box.value = keep;
tidy();
onLeave(() => { if (box.isConnected) lastPaste = box.value.trim(); });
return came;
}
function label() {
const name = carried || (history.state && history.state.name) || ''; // typed into the search, or known from the barcode
carried = '';
if (name) { note({ name }); $('h1').textContent = name; $('.lead').textContent = 'Type or scan its ingredient list and get an automatic answer.'; }
$('.paste').outerHTML = LIST_FORM;
if (listForm({ name, code: gtin(new URLSearchParams(location.search).get('n') || '') })) $('.paste button[type=submit]').click(); // a whole label came over from the search
}
let lastPaste = '', giveBack = '', carried = ''; // the last list, for a message to us; a list to put back into the box; a name on its way there
const codeInAddress = () => { const m = location.hash.match(/^#pro=(.{1,90})$/); try { return m ? decodeURIComponent(m[1]) : ''; } catch (e) { return m[1]; } };
const MANY = /(?:[^s\u2019']s|ies)$/i, KNOWN = /^(?:skittles|doritos|cheetos|takis|cheerios|twizzlers|fritos|funyuns|pringles|nerds|gushers|ruffles|starbursts?|smarties|pop-tarts|m&m\u2019?'?s)\b/i;
const several = name => !!name && (KNOWN.test(name) || MANY.test(name.replace(/[^\p{L}\p{N}\u2019'&]+$/u, '')));
function proPage() {
const box = $('#pro'), came = codeInAddress(), waits = whoWaits(), full = !!waits && new URLSearchParams(location.search).has('full');
const form = $('.codeform', box), field = $('#pro-code'), say = $('#pro-say'), buy = $('[data-buy]', box);
let gone = false;
onLeave(() => { gone = true; page.classList.remove('code'); });
const paint = p => {
main().classList.toggle('on', !!p);
$('[data-off]', box).hidden = !!p; $('[data-on]', box).hidden = !p; $('.tell', box).hidden = !!p;
main().classList.toggle('offer', full && !p);
$('.pass', box).disabled = full && !p;
if (!p) return;
$('#pro-until').textContent = longDay(p.until);
if (SITE.PRO_RENEWS) { $('[data-rolling]', box).hidden = !!p.ends; $('[data-ending]', box).hidden = !p.ends; }
const mine = (store.get('pro', null) || {}).code, line = $('.mycode', box); // for the other phones of the family and for the page on the home screen
line.hidden = !mine;
if (mine) {
$('b', line).textContent = mine;
$('button', line).onclick = async e => { const b = e.currentTarget, ok = await copy(mine); b.textContent = ok ? 'Copied' : 'Hold the code to copy it'; setTimeout(() => { if (b.isConnected) b.textContent = 'Copy'; }, 2500); };
}
const next = $('[data-waiting]', box), about = $('.about', box);
if (!waits) return;
about.hidden = false; // the snack somebody bought it for comes first
about.textContent = waits.name ? `Now, about ${several(waits.name) ? 'those ' : ''}${waits.name}\u2026` : 'Now, about your list\u2026';
next.href = at(waits.to); next.textContent = several(waits.name) ? 'Check them now' : 'Check it now';
next.onclick = () => { if (waits.text) { carried = waits.name; try { sessionStorage.setItem('halal-or-nah label', waits.text); } catch (e) { giveBack = waits.text; } } };
};
if (full && !pro()) { // the free checks are used and this answer is there: the offer is about this very snack
const ready = $('#ready', box), h = $('.hero h1', box), h2 = document.createElement('h2'), name = waits.name || 'your list';
h2.innerHTML = h.innerHTML; h.replaceWith(h2);
ready.innerHTML = `<h1 tabindex="-1"${name.length > 34 ? ' class="many"' : ''}>What about <span>${nm(name)}?</span></h1><p>${usedUp()}<br>The answer is ready. Check it now with Pro.</p>`;
ready.hidden = false;
}
const comparison = $('#compare', box), slider = $('#basket', box);
const switches = $$('[aria-controls=compare]', box);
if (!full && window.free().start) {
const remaining = window.free().left;
$('[data-stay]', box).textContent = `Stay free, ${remaining} ${remaining === 1 ? 'check' : 'checks'} left`;
}
const display = () => {
const n = Number(slider.value), freeCount = Math.min(n, PER_DAY);
$('output', comparison).value = n;
$('.comparison', comparison).textContent = `Free covers ${freeCount} of ${n}. Pro covers ${n} of ${n}.`;
$('.meter', comparison).innerHTML = Array.from({ length: +slider.max }, (_, i) =>
`<i class="${i < freeCount ? 'included' : i < n ? 'extra' : ''}"></i>`).join('');
};
slider.oninput = display;
switches.forEach(b => b.onclick = () => {
const open = comparison.hidden;
comparison.hidden = !open;
switches.forEach(x => x.setAttribute('aria-expanded', open));
$('.compare-link span', box).textContent = open ? 'Close comparison' : 'Compare limits';
if (open) { display(); if (document.activeElement === b && b.matches(':focus-visible')) slider.focus({ preventScroll: true }); comparison.scrollIntoView({ block: 'nearest' }); }
});
paint(pro());
askAgain().then(asked => { if (asked && !gone) paint(pro()); });
const pick = () => {
const v = $('input[name=plan]:checked', box).value, url = v === 'year' ? SITE.PRO_YEAR_URL : SITE.PRO_MONTH_URL;
const term = $('.pass-term', box);
const each = SITE.PRO_RENEWS, price = v === 'year' ? SITE.PRO_YEAR_PRICE : SITE.PRO_MONTH_PRICE;
term.textContent = each ? (v === 'year' ? 'Yearly' : 'Monthly') : v === 'year' ? '1 year' : '1 month';
if (each) $('.once', box).textContent = `Renews every ${v} at ${price}. Cancel any time.`;
box.classList.toggle('monthly', v === 'month');
buy.innerHTML = url ? `<span>Get Pro for ${esc(price)}${each ? ` a ${v}` : ''}</span>${icon('on')}` : 'Opens soon';
if (url) { buy.href = url; buy.removeAttribute('aria-disabled'); } else { buy.removeAttribute('href'); buy.setAttribute('aria-disabled', 'true'); }
};
$$('input[name=plan]', box).forEach(i => { i.onchange = pick; });
pick();
const enterCode = () => { form.hidden = false; field.focus({ preventScroll: true }); form.scrollIntoView({ block: 'center', behavior: calm() ? 'auto' : 'smooth' }); };
$$('[data-code]', box).forEach(b => { b.onclick = enterCode; });
async function check(typed, mailed) {
const go = $('button', form), rest = new Promise(r => setTimeout(r, 900)); // long enough to read what is happening
if (go.disabled) return;
if (!mailed && typed.trim()) { say.className = 'busy'; say.textContent = 'Checking your code'; go.disabled = true; }
const r = await useCode(typed);
if (typed.trim()) await rest;
go.disabled = false; say.className = '';
if (gone) return;
if (mailed) {
page.classList.remove('code');
if (r.wrong) { field.value = typed; form.hidden = false; }
}
if (!r.offline && codeInAddress()) history.replaceState(history.state, '', location.pathname + location.search); // checked: the code leaves the address
if (r.wrong) {
say.innerHTML = esc(r.wrong) + (r.help ? ` <a href="mailto:${esc(SITE.SUPPORT_EMAIL)}">${esc(SITE.SUPPORT_EMAIL)}</a>` : '');
if (mailed) form.scrollIntoView({ block: 'center' }); else field.focus();
return;
}
say.textContent = ''; field.value = ''; form.hidden = true;
window.chips();
const m = main(); // the moment it was bought for: the ring closes in gold
m.classList.add('won', 'fresh');
const over = setTimeout(() => m.classList.remove('fresh'), 3200);
onLeave(() => clearTimeout(over));
paint(r);
if (navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) navigator.vibrate([25, 70, 45]);
scrollTo(0, 0);
$('.won-h', box).focus({ preventScroll: true });
}
form.onsubmit = e => { e.preventDefault(); field.blur(); check(field.value); };
field.oninput = () => { say.textContent = ''; };
if (came) check(came, true);
}
addEventListener('hashchange', () => { // the button in the email, tapped while this page is open
if (!codeInAddress()) return;
if (main().dataset.kind === 'pro') proPage(); else go(at('pro/') + location.hash, { replace: true });
});
function stand(x) { // one pack on the shelf
const it = finder && finder.bySlug(x.s), held = finder && !it, loose = !held && x.c && (!it || it.loose.includes(x.c)); // loose: saved from a pack nobody has compared yet
const a = held || loose ? '' : it ? it.answer : x.a, pic = it && it.pic ? it.pic.replace(/\.s\.webp$/, '.m.webp') : '', name = it ? it.name : x.n;
const note = held ? 'We are reading this label again.' : a && it && x.a && a !== x.a ? 'Answer updated. Tap to check again.' : '';
return `<li class="stand"><a href="${ROOT}is/${x.s}/${loose ? `?n=${x.c}` : ''}"><span class="glass">${pic ? `<img${/\.webp$/.test(pic) ? '' : ' class="flat"'} src="${ROOT}${pic}" alt="" width="114" height="103" decoding="async">` : `<span class="letter" aria-hidden="true">${esc(name.replace(/[^A-Za-z0-9]/g, '').slice(0, 1).toUpperCase())}</span>`}</span>${loose ? '<span class="tag pack">Check this pack</span>' : ''}<b>${nm(name)}</b>${note ? `<i>${note}</i>` : ''}</a><button class="off" type="button" data-off="${esc(x.s)}" aria-label="Remove ${esc(x.n)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></li>`;
}
async function savedList() {
const box = $('#saved-list'), empty = box.innerHTML, lead = $('#saved-lead');
let gone = false;
onLeave(() => { gone = true; });
const honest = () => savedSay().then(t => { if (saved.length) lead.textContent = t; });
if (navigator.serviceWorker) navigator.serviceWorker.ready.then(honest);
const paint = () => {
if (gone) return;
if (!saved.length) lead.textContent = 'Your snack shelf, ready for the next trip.'; else honest();
if (!saved.length) { box.innerHTML = empty; return; }
box.innerHTML = `<ul class="shelves">${saved.map(stand).join('')}</ul><div class="btns after"><button class="btn wide" type="button" data-send-list>Share the list</button></div>`;
$('[data-send-list]', box).onclick = () => share({ title: 'My list from Halal or Nah', text: listText() }, $('.after', box));
};
box.addEventListener('click', e => {
const b = e.target.closest('[data-off]');
if (!b) return;
const old = saved.slice(), i = saved.findIndex(x => x.s === b.dataset.off), name = saved[i].n;
saved.splice(i, 1); keepSaved(); paint();
const next = $$('[data-off]', box)[Math.min(i, saved.length - 1)] || $('h1');
next.focus();
const note = said(`Removed ${name}.`, 'Undo', () => { saved = old; keepSaved(); paint(); const again = $(`[data-off="${CSS.escape(old[i].s)}"]`, box); if (again) again.focus(); });
const ul = $('.shelves', box), li = document.createElement('li'); // it stands where the row was
if (!saved.length) return box.prepend(note);
li.className = 'gone'; li.append(note); ul.insertBefore(li, ul.children[i] || null);
});
paint();
try { await index(); await mergeSaved(); } catch (e) { /* what is on the phone is enough */ }
paint();
}
function listText() {
const links = saved.map(x => {
const it = finder && finder.bySlug(x.s);
if (finder && !it) return '';
const loose = x.c && (!it || it.loose.includes(x.c));
const path = `is/${x.s}/${loose ? `?n=${x.c}` : ''}`;
return `${loose ? 'Not compared yet, check the pack\n' : ''}${it ? it.name : x.n}\n${at(path)}`;
});
return ['My snacks from Halal or Nah', ...links.filter(Boolean), 'Open a snack to see what its US label says.'].join('\n\n');
}
function words() {
const id = new URLSearchParams(location.search).get('word');
const el = id && (document.getElementById(`w-${id}`) || $$('details[data-key]').find(d => d.dataset.key.split(' ').includes(id)));
if (!el) return;
if (el.matches('details')) el.open = true;
requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
}
function ask() {
const p = new URLSearchParams(location.search), box = $('#msg'), wrong = p.get('why') === 'mistake';
const write = name => {
const c = gtin(p.get('code') || ''), lines = [];
if (wrong) lines.push(`Salam, I think your answer${name ? ` for ${name}` : ''} is not right.`, 'My pack says: ');
else lines.push(`Salam, can you check this one for me?`, `Product: ${name || ''}`);
if (c) lines.push(`Barcode: ${c.replace(/^0(?=\d{12}$)/, '')}`);
if (p.get('paste') && lastPaste) lines.push(`Label: ${lastPaste.slice(0, 1500)}`);
return lines.join('\n');
};
if (wrong) { $('h1').textContent = 'Tell us'; }
const slug = p.get('about');
let name = (p.get('name') || '').slice(0, 80);
const fill = () => { box.value = write(name); };
if (slug) {
const known = pages && pages[`is/${slug}/`];
if (known) name = (known.a.match(/data-name="([^"]*)"/) || [])[1] || '';
const d = document.createElement('textarea'); d.innerHTML = name; name = d.value;
if (!name) index().then(f => { const it = f.bySlug(slug); if (it && box.value === write('')) { name = it.name; fill(); } }).catch(() => {});
}
if (slug || name || p.get('code') || p.get('paste') || wrong) fill();
$('[data-copy]').onclick = async e => {
const ok = await copy(box.value.trim());
e.target.textContent = ok ? 'Copied' : 'Select the text and copy it';
setTimeout(() => { if (e.target.isConnected) e.target.textContent = 'Copy the message'; }, 2500);
};
}
function sendVia(a, e) {
const text = $('#msg').value.trim();
if (a.dataset.send === 'email') { a.href = `mailto:${SITE.email}?subject=${encodeURIComponent('Please check this one')}&body=${encodeURIComponent(text)}`; return; }
copy(text).then(ok => { if (ok) a.after(said('Your message is copied. Paste it there.')); });
}
function swaps() {
const select = $('#craving');
const update = () => {
const previous = select.value;
select.length = 1;
for (const a of $$('.jump a')) select.add(new Option(a.textContent, a.hash.slice(1)));
select.value = document.getElementById(previous) ? previous : '';
};
update();
select.onchange = () => {
for (const section of $$('.swaps section[id]')) section.hidden = !!select.value && select.value !== section.id;
};
select.options[0].textContent = 'All categories';
const observer = new MutationObserver(() => { update(); select.onchange(); });
observer.observe($('.jump'), { childList: true });
onLeave(() => observer.disconnect());
}
const SCREENS = { home, answer, code, label, swaps, saved: savedList, words, ask, pro: proPage };
function pinLinks(root, address) {
for (const e of $$('img, a[href^="."]', root)) {
const attr = e.tagName === 'A' ? 'href' : e.hasAttribute('src') ? 'src' : 'data-src';
const path = e.getAttribute(attr);
if (path) e.setAttribute(attr, new URL(path, address).href);
}
}
function enter(o = {}) {
if (o.first) pinLinks(main(), location.href);
const f = SCREENS[main().dataset.kind];
if (f) f(o);
}
async function take(name) {
const r = await fetch(at(name), { priority: 'low' });
if (!r.ok) throw new Error(r.status);
return r.json();
}
let opened = Date.now();
function renew() { // a new version is on this phone. On the start page, right after opening and before anything was touched, it is taken at once; everywhere else with the next tap
const m = main(), q = $('#q', m);
if (stale && m.dataset.kind === 'home' && !(q && q.value) && !m.matches('.searching, .filming') && !$('#sheet').open && (document.hidden || Date.now() - opened < 12000)) location.reload();
}
let busy = false;
async function freshen(tries = 4) { // a new version is here: show its answers now, load its code with the next screen
if (busy) return;
busy = true;
let whole = false;
try {
const now = await fetch(at('version.json'), { cache: 'no-store' }).then(r => r.json());
if (now.v !== set.v) {
const [b, list] = await Promise.all([now.bundle, now.index].map(take)); // nothing changes before both are here
if (now.app !== set.app || now.look !== set.look) stale = true;
if (!stale) { loadAuto.forget(); loadNames.forget(); } // with the old app its own files go on working
pages = b.pages; useList(list); asked = Promise.resolve(finder); says = null;
Object.assign(set, now);
const p = pages[keyOf(location)] || pages['404'], m = main(), kind = m.dataset.kind, q = $('#q', m);
if (q && q.value) q.dispatchEvent(new Event('input')); // the list under a typed name
else if (/^(answer|held|home|shelf|swaps|saved)$/.test(kind) && document.activeElement !== q) {
const t = document.createElement('template');
t.innerHTML = `<main${p.a}>${p.m}</main>`;
window.ended(t.content);
const n = t.content.firstChild, looks = x => [x.dataset.answer, ...$$('.pick, .why, .packs, .packs-note, .variant, .forpack, .order, .truth, .label, .row, .swap', x).map(y => y.textContent)].join('|');
if (looks(n) !== looks(m)) {
const was = m.dataset.answer;
draw(p, { keep: true });
if (was && was !== n.dataset.answer) $('.body', main()).prepend(said(p.k === 'answer' ? 'We just updated this answer.' : 'We took this answer down to check it again.'));
}
}
}
whole = true;
} catch (e) { /* no signal, or an iPhone stopped the old worker while it was fetching this for us: once more */ }
busy = false;
renew();
if (!whole && tries) setTimeout(freshen, 1200, tries - 1);
}
let lastLook = 0;
async function checkVersion() {
if (Date.now() - lastLook < 60000 || navigator.onLine === false) return;
lastLook = Date.now();
try {
const r = await fetch(at('version.json'), { cache: 'no-store' });
if (r.redirected && new URL(r.url).origin !== location.origin) return moved(new URL('./', r.url).href);
if (!r.ok) return;
const now = await r.json();
if (now.v !== set.v) { if (worker) worker.update().catch(() => {}); freshen(); }
} catch (e) { /* no signal */ }
}
async function moved(to) { // the site has a new address: hand over the list, then go there
try {
for (const r of await navigator.serviceWorker.getRegistrations()) if (r.scope === ROOT) await r.unregister();
for (const k of await caches.keys()) if (k.startsWith('halal-or-nah')) await caches.delete(k); // ours only
} catch (e) { /* carry on */ }
location.replace(to + (keyOf(location) || '') + location.search + (saved.length ? `#saved=${saved.map(ticket).join('.')}` : ''));
}
if (location.hash.startsWith('#saved=')) {
const ids = location.hash.slice(7);
history.replaceState(history.state, '', location.pathname + location.search);
if (/^[a-z0-9.-]+$/.test(ids)) document.cookie = `saved=${[...new Set([...cookieIds(), ...ids.split('.')])].join('.')}; path=${cookiePath}; max-age=34560000; samesite=lax`;
}
let worker = null;
if ('serviceWorker' in navigator && (location.protocol === 'https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname))) {
navigator.serviceWorker.register(at('sw.js'), { scope: ROOT, updateViaCache: 'none' }).then(r => { worker = r; }).catch(() => {});
navigator.serviceWorker.addEventListener('message', e => { if (e.data && e.data.v && e.data.v !== set.v) freshen(); });
}
document.addEventListener('visibilitychange', () => { if (document.hidden) return renew(); opened = Date.now(); window.ended(); checkVersion(); askAgain(); }); // it may be a new day
addEventListener('online', checkVersion);
window.ready = 1;
enter({ first: true });
if (navigator.serviceWorker && navigator.serviceWorker.controller) checkVersion(); // this page came from the phone: is there anything newer?
if (history.state && history.state.y) requestAnimationFrame(() => scrollTo(0, history.state.y));
if (cookieIds().length > saved.length) mergeSaved().then(n => { if (n) paintSave(); }).catch(() => {});
if (main().dataset.kind === 'home') index().catch(() => {});
const idle = window.requestIdleCallback || (f => setTimeout(f, 400));
const later = () => idle(() => {
take(set.bundle).then(b => { if (!pages) pages = b.pages; }).catch(() => {});
setTimeout(checkVersion, 1500);
askAgain();
const c = navigator.connection || {};
if (!c.saveData && !/2g/.test(c.effectiveType || '') && navigator.serviceWorker) navigator.serviceWorker.ready.then(async r => { const f = await index(); setTimeout(() => r.active && r.active.postMessage({ pics: [...f.items.map(x => x.pic).filter(Boolean), ...f.signs] }), 3000); }).catch(() => {});
}, { timeout: 2500 });
if (document.readyState === 'complete') later(); else addEventListener('load', later);

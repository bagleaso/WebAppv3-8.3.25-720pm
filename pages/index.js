
export default function Home() {
  return (
    <main className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Sales Entry Form (v3)</h1>
      <form action="https://formspree.io/f/moqgqzya" method="POST" className="space-y-4">
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">LAST NAME</span>
          <input type="text" name="B1" className="w-full border rounded p-2" placeholder="LAST NAME" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">FIRST NAME</span>
          <input type="text" name="C1" className="w-full border rounded p-2" placeholder="FIRST NAME" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">SPOUSE NAME</span>
          <input type="text" name="D1" className="w-full border rounded p-2" placeholder="SPOUSE NAME" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">ADDRESS</span>
          <input type="text" name="B2" className="w-full border rounded p-2" placeholder="ADDRESS" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">ZIP CODE</span>
          <select name="C2" className="w-full border rounded p-2">
            <option value='34101'>34101</option>
<option value='34102'>34102</option>
<option value='34103'>34103</option>
<option value='34104'>34104</option>
<option value='34105'>34105</option>
<option value='34106'>34106</option>
<option value='34107'>34107</option>
<option value='34112'>34112</option>
<option value='34113'>34113</option>
<option value='34114'>34114</option>
<option value='34116'>34116</option>
<option value='34117'>34117</option>
<option value='34140'>34140</option>
<option value='34145'>34145</option>
<option value='34146'>34146</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">COMMUNITY</span>
          <select name="B3" className="w-full border rounded p-2">
            <option value='ESPLANADE BTI'>ESPLANADE BTI</option>
<option value='SEVEN SHORES'>SEVEN SHORES</option>
<option value='NOT IN A COMMUNITY'>NOT IN A COMMUNITY</option>
<option value='TAMARINDO'>TAMARINDO</option>
<option value='CAYMAS'>CAYMAS</option>
<option value='VERONA WALK'>VERONA WALK</option>
<option value='MARCO ISLAND'>MARCO ISLAND</option>
<option value='REFLECTION LAKES'>REFLECTION LAKES</option>
<option value='LELY'>LELY</option>
<option value='WINDING CYPRESS'>WINDING CYPRESS</option>
<option value='ISLES OF COLLIER'>ISLES OF COLLIER</option>
<option value='NAPLES RESERVE'>NAPLES RESERVE</option>
<option value='FIDDLERS CREEK'>FIDDLERS CREEK</option>
<option value='MOON LAKES'>MOON LAKES</option>
<option value='GREENWOOD LAKES'>GREENWOOD LAKES</option>
<option value=''></option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">GATE CODE</span>
          <input type="text" name="B4" className="w-full border rounded p-2" placeholder="GATE CODE" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">PHONE</span>
          <input type="text" name="B5" className="w-full border rounded p-2" placeholder="PHONE" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">EMAIL</span>
          <input type="text" name="B6" className="w-full border rounded p-2" placeholder="EMAIL" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Pool Gallons</span>
          <input type="text" name="B8" className="w-full border rounded p-2" placeholder="Pool Gallons" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Pool Area</span>
          <input type="text" name="B9" className="w-full border rounded p-2" placeholder="Pool Area" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Pool Internal SqFt</span>
          <input type="text" name="B10" className="w-full border rounded p-2" placeholder="Pool Internal SqFt" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Pool Perimeter</span>
          <input type="text" name="B11" className="w-full border rounded p-2" placeholder="Pool Perimeter" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Pool Shallow End Depth</span>
          <input type="text" name="B12" className="w-full border rounded p-2" placeholder="Pool Shallow End Depth" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Pool Deep End Depth</span>
          <input type="text" name="B13" className="w-full border rounded p-2" placeholder="Pool Deep End Depth" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Spa Gallons</span>
          <input type="text" name="B14" className="w-full border rounded p-2" placeholder="Spa Gallons" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Spa Area</span>
          <input type="text" name="B15" className="w-full border rounded p-2" placeholder="Spa Area" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Spa Internal SqFt</span>
          <input type="text" name="B16" className="w-full border rounded p-2" placeholder="Spa Internal SqFt" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Spa Perimeter</span>
          <input type="text" name="B17" className="w-full border rounded p-2" placeholder="Spa Perimeter" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Spa Depth</span>
          <input type="text" name="B18" className="w-full border rounded p-2" placeholder="Spa Depth" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">ENVELOPE (Pool + Spa)</span>
          <input type="text" name="B20" className="w-full border rounded p-2" placeholder="ENVELOPE (Pool + Spa)" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
Found in Smart Data in Pool Studio</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">REBAR</span>
          <input type="text" name="B21" className="w-full border rounded p-2" placeholder="REBAR" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
Pull this number directly out of Pool Studio with the Pool (and if applicable, Spa as well) highlighted</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Deck SqFt</span>
          <input type="text" name="B22" className="w-full border rounded p-2" placeholder="Deck SqFt" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
Found in Smart Data in Pool Studio</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Deck Drain Length LNFT</span>
          <input type="text" name="B23" className="w-full border rounded p-2" placeholder="Deck Drain Length LNFT" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
Calculate from Pool Studio</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">BackYard Property LNFT</span>
          <input type="text" name="B25" className="w-full border rounded p-2" placeholder="BackYard Property LNFT" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Tile Price per SqFt</span>
          <input type="text" name="B30" className="w-full border rounded p-2" placeholder="Tile Price per SqFt" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
IF THEY HAVEN'T CHOSEN YET… PUT 10</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Coping Cost per LNFT</span>
          <input type="text" name="B31" className="w-full border rounded p-2" placeholder="Coping Cost per LNFT" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
IF THEY HAVEN'T CHOSEN YET… PUT 6.5</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Deck Cost per SQFT</span>
          <input type="text" name="B32" className="w-full border rounded p-2" placeholder="Deck Cost per SQFT" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
IF THEY HAVEN'T CHOSEN YET… PUT
6.5 for Travertine/Marble
3.75 for Concrete Pavers</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Is it Colored Pebble?</span>
          <select name="B33" className="w-full border rounded p-2">
            <option value='YES'>YES</option>
<option value='NO'>NO</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Pebble Cost per Kit</span>
          <input type="text" name="B34" className="w-full border rounded p-2" placeholder="Pebble Cost per Kit" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
IF THEY HAVEN'T CHOSEN YET… PUT 400</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Is there enough space on property to leave 60% of the dirt on site?</span>
          <select name="B38" className="w-full border rounded p-2">
            <option value='YES'>YES</option>
<option value='NO'>NO</option>
          </select>
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
If enough dirt can't be left on site I have to charge to haul it off and probably charge to have some brought back in for backfill and/or final grade</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Does the Pool have a SPA?</span>
          <select name="B41" className="w-full border rounded p-2">
            <option value='YES'>YES</option>
<option value='NO'>NO</option>
          </select>
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
REQUIRED OR IT WILL MESS UP A FORMULA</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">RAISED SPA (Y or N)</span>
          <select name="B42" className="w-full border rounded p-2">
            <option value='YES'>YES</option>
<option value='NO'>NO</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">How many SPA JETS?</span>
          <select name="B43" className="w-full border rounded p-2">
            <option value='0'>0</option>
<option value='1'>1</option>
<option value='2'>2</option>
<option value='3'>3</option>
<option value='4'>4</option>
<option value='5'>5</option>
<option value='6'>6</option>
<option value='7'>7</option>
<option value='8'>8</option>
<option value='9'>9</option>
<option value='10'>10</option>
<option value='11'>11</option>
<option value='12'>12</option>
          </select>
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
More than 8 Jets REQUIRES an additional Pump or an upgrade of current one</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">How many SPA LIGHTS?</span>
          <select name="B44" className="w-full border rounded p-2">
            <option value='1'>1</option>
<option value='2'>2</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Spa Distance from EQ Pad</span>
          <input type="text" name="B45" className="w-full border rounded p-2" placeholder="Spa Distance from EQ Pad" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
In Pool Studio measure out straight lines and right angles through the dirt from the EQ PAD to the middle of the Spa, used to help calculate various piping and/or light cord length</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Spa Bench LNFT</span>
          <input type="text" name="B46" className="w-full border rounded p-2" placeholder="Spa Bench LNFT" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
Calculate from Pool Studio</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">ALL Infinite Watercolor Lighting System</span>
          <select name="B52" className="w-full border rounded p-2">
            <option value='YES'>YES</option>
<option value='NO'>NO</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">How many POOL LIGHTS?</span>
          <select name="B53" className="w-full border rounded p-2">
            <option value='0'>0</option>
<option value='1'>1</option>
<option value='2'>2</option>
<option value='3'>3</option>
<option value='4'>4</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">TOTAL Bench LNFT</span>
          <input type="text" name="B54" className="w-full border rounded p-2" placeholder="TOTAL Bench LNFT" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
Calculate from Pool Studio
This is only for Pool (not Spa)</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Sunshelf?</span>
          <select name="B55" className="w-full border rounded p-2">
            <option value='YES'>YES</option>
<option value='NO'>NO</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Raised Beam Length? LNFT</span>
          <input type="text" name="B56" className="w-full border rounded p-2" placeholder="Raised Beam Length? LNFT" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
Calculate from Pool Studio</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Raised Beam Height? LNFT</span>
          <input type="text" name="B57" className="w-full border rounded p-2" placeholder="Raised Beam Height? LNFT" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
Calculate from Pool Studio</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Bottom Step Length LNFT</span>
          <input type="text" name="B58" className="w-full border rounded p-2" placeholder="Bottom Step Length LNFT" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
Calculate from Pool Studio</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Middle Step Length LNFT</span>
          <input type="text" name="B59" className="w-full border rounded p-2" placeholder="Middle Step Length LNFT" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
Calculate from Pool Studio</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Middle Step Length LNFT</span>
          <input type="text" name="B60" className="w-full border rounded p-2" placeholder="Middle Step Length LNFT" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
Calculate from Pool Studio</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Top Step Length LNFT</span>
          <input type="text" name="B61" className="w-full border rounded p-2" placeholder="Top Step Length LNFT" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
Calculate from Pool Studio</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Sunshelft SQFT</span>
          <input type="text" name="B62" className="w-full border rounded p-2" placeholder="Sunshelft SQFT" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
Calculate from Pool Studio</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">DISTANCE TO NEAREST FRONT CORNER OF POOL FROM EQ PAD</span>
          <select name="B64" className="w-full border rounded p-2">
            <option value='YES'>YES</option>
<option value='NO'>NO</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">SQFT to be Removed?</span>
          <input type="text" name="D64" className="w-full border rounded p-2" placeholder="SQFT to be Removed?" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Removing Existing Footer?</span>
          <select name="B65" className="w-full border rounded p-2">
            <option value='YES'>YES</option>
<option value='NO'>NO</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">LNFT to be Removed?</span>
          <input type="text" name="D65" className="w-full border rounded p-2" placeholder="LNFT to be Removed?" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Removing Existing Pavers?</span>
          <select name="B66" className="w-full border rounded p-2">
            <option value='YES'>YES</option>
<option value='NO'>NO</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">SQFT to be Removed?</span>
          <input type="text" name="D66" className="w-full border rounded p-2" placeholder="SQFT to be Removed?" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">DISTANCE TO NEAREST FRONT CORNER OF POOL FROM EQ PAD</span>
          <input type="text" name="B69" className="w-full border rounded p-2" placeholder="DISTANCE TO NEAREST FRONT CORNER OF POOL FROM EQ PAD" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
In Pool Studio measure out straight lines and right angles from the EQ PAD to the closest corner of the pool</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">DISTANCE TO FARTHEST BACK CORNER OF POOL FROM EQ PAD</span>
          <input type="text" name="B71" className="w-full border rounded p-2" placeholder="DISTANCE TO FARTHEST BACK CORNER OF POOL FROM EQ PAD" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
In Pool Studio measure out straight lines and right angles from the EQ PAD to the farthest corner of the pool from the EQ Pad</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">DISTANCE TO NEAREST BACK CORNER OF POOL FROM EQ PAD</span>
          <input type="text" name="B73" className="w-full border rounded p-2" placeholder="DISTANCE TO NEAREST BACK CORNER OF POOL FROM EQ PAD" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
In Pool Studio measure out straight lines and right angles from the EQ PAD to the further corner of the pool that's on the same side of the EQ PAD</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">DISTANCE TO MIDDLE OF THE DEEP END</span>
          <input type="text" name="B75" className="w-full border rounded p-2" placeholder="DISTANCE TO MIDDLE OF THE DEEP END" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
In Pool Studio measure out straight lines and right angles from the EQ PAD to the middle of the deep end --- I'll use this to estimate pipe needed for MainDrain</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">DISTANCE TO MIDDLE OF THE SPA (IF APPLICABLE)</span>
          <input type="text" name="B77" className="w-full border rounded p-2" placeholder="DISTANCE TO MIDDLE OF THE SPA (IF APPLICABLE)" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
In Pool Studio measure out straight lines and right angles from the EQ PAD to the middle of the spa--- I'll use this to estimate pipe needed for Spa MainDrain and Lights Cord Length</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Baby Barrier</span>
          <select name="F69" className="w-full border rounded p-2">
            <option value='YES'>YES</option>
<option value='NO'>NO</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">LNFT?</span>
          <input type="text" name="F70" className="w-full border rounded p-2" placeholder="LNFT?" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Gates?</span>
          <select name="F71" className="w-full border rounded p-2">
            <option value='0'>0</option>
<option value='1'>1</option>
<option value='2'>2</option>
<option value='3'>3</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Retaining Wall</span>
          <select name="F73" className="w-full border rounded p-2">
            <option value='YES'>YES</option>
<option value='NO'>NO</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">LNFT?</span>
          <input type="text" name="F74" className="w-full border rounded p-2" placeholder="LNFT?" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">SCREEN PRICE BEFORE ANY DEPOSITS</span>
          <input type="text" name="H76" className="w-full border rounded p-2" placeholder="SCREEN PRICE BEFORE ANY DEPOSITS" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Is there any DEMO that needs to be completed? PUT NOTES BELOW</span>
          <input type="text" name="B80" className="w-full border rounded p-2" placeholder="Is there any DEMO that needs to be completed? PUT NOTES BELOW" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">ANYTHING THAT ISN'T EXPLICITLY ASKED ABOUT ON THIS SHEET - PUT A NOTE IN THE BLUE BOX SO IT ISN'T MISSED PLEASE!</span>
          <input type="text" name="B84" className="w-full border rounded p-2" placeholder="ANYTHING THAT ISN'T EXPLICITLY ASKED ABOUT ON THIS SHEET - PUT A NOTE IN THE BLUE BOX SO IT ISN'T MISSED PLEASE!" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
Does the customer want any extra stuff not listed in the dropdowns like a second skimmer or extra returns or special requests...</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">PLYWOOD</span>
          <select name="E11" className="w-full border rounded p-2">
            <option value='YES'>YES</option>
<option value='NO'>NO</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">How many boards?</span>
          <select name="E12" className="w-full border rounded p-2">
            <option value='0'>0</option>
<option value='1'>1</option>
<option value='2'>2</option>
<option value='3'>3</option>
<option value='4'>4</option>
<option value='5'>5</option>
<option value='6'>6</option>
<option value='7'>7</option>
<option value='8'>8</option>
<option value='9'>9</option>
<option value='10+'>10+</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">UMBRELLA HOLDERS</span>
          <select name="E14" className="w-full border rounded p-2">
            <option value='YES'>YES</option>
<option value='NO'>NO</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">How many Umbrella Sleeves?</span>
          <select name="E15" className="w-full border rounded p-2">
            <option value='0'>0</option>
<option value='1'>1</option>
<option value='2'>2</option>
<option value='3'>3</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Does the Pool have an LED bubbler?</span>
          <select name="E18" className="w-full border rounded p-2">
            <option value='YES'>YES</option>
<option value='NO'>NO</option>
          </select>
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
REQUIRED OR IT WILL MESS UP A FORMULA</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">How many LED bubblers?</span>
          <select name="E19" className="w-full border rounded p-2">
            <option value='0'>0</option>
<option value='1'>1</option>
<option value='2'>2</option>
<option value='3'>3</option>
<option value='4'>4</option>
<option value='5'>5</option>
<option value='6'>6</option>
<option value='7'>7</option>
<option value='8'>8</option>
<option value='9'>9</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">REGULAR Sheer Descents</span>
          <select name="E22" className="w-full border rounded p-2">
            <option value='YES'>YES</option>
<option value='NO'>NO</option>
          </select>
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
REQUIRED OR IT WILL MESS UP A FORMULA</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">How many TOTAL REGULAR Sheers?</span>
          <select name="E23" className="w-full border rounded p-2">
            <option value='0'>0</option>
<option value='1'>1</option>
<option value='2'>2</option>
<option value='3'>3</option>
<option value='4'>4</option>
<option value='5'>5</option>
<option value='6'>6</option>
<option value='7'>7</option>
<option value='8'>8</option>
<option value='9'>9</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Regular Sheer #1</span>
          <select name="E24" className="w-full border rounded p-2">
            <option value='1 FOOT'>1 FOOT</option>
<option value='2 FOOT'>2 FOOT</option>
<option value='3 FOOT'>3 FOOT</option>
<option value='4 FOOT'>4 FOOT</option>
<option value='5 FOOT'>5 FOOT</option>
<option value='6 FOOT'>6 FOOT</option>
<option value='7 FOOT'>7 FOOT</option>
<option value='8 FOOT'>8 FOOT</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">How Many This Length</span>
          <select name="F24" className="w-full border rounded p-2">
            <option value='0'>0</option>
<option value='1'>1</option>
<option value='2'>2</option>
<option value='3'>3</option>
<option value='4'>4</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Regular Sheer #2</span>
          <select name="E25" className="w-full border rounded p-2">
            <option value='1 FOOT'>1 FOOT</option>
<option value='2 FOOT'>2 FOOT</option>
<option value='3 FOOT'>3 FOOT</option>
<option value='4 FOOT'>4 FOOT</option>
<option value='5 FOOT'>5 FOOT</option>
<option value='6 FOOT'>6 FOOT</option>
<option value='7 FOOT'>7 FOOT</option>
<option value='8 FOOT'>8 FOOT</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">How Many This Length</span>
          <select name="F25" className="w-full border rounded p-2">
            <option value='0'>0</option>
<option value='1'>1</option>
<option value='2'>2</option>
<option value='3'>3</option>
<option value='4'>4</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Regular Sheer #3</span>
          <select name="E26" className="w-full border rounded p-2">
            <option value='1 FOOT'>1 FOOT</option>
<option value='2 FOOT'>2 FOOT</option>
<option value='3 FOOT'>3 FOOT</option>
<option value='4 FOOT'>4 FOOT</option>
<option value='5 FOOT'>5 FOOT</option>
<option value='6 FOOT'>6 FOOT</option>
<option value='7 FOOT'>7 FOOT</option>
<option value='8 FOOT'>8 FOOT</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">How Many This Length</span>
          <select name="F26" className="w-full border rounded p-2">
            <option value='0'>0</option>
<option value='1'>1</option>
<option value='2'>2</option>
<option value='3'>3</option>
<option value='4'>4</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Regular Sheer #4</span>
          <select name="E27" className="w-full border rounded p-2">
            <option value='1 FOOT'>1 FOOT</option>
<option value='2 FOOT'>2 FOOT</option>
<option value='3 FOOT'>3 FOOT</option>
<option value='4 FOOT'>4 FOOT</option>
<option value='5 FOOT'>5 FOOT</option>
<option value='6 FOOT'>6 FOOT</option>
<option value='7 FOOT'>7 FOOT</option>
<option value='8 FOOT'>8 FOOT</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">How Many This Length</span>
          <select name="F27" className="w-full border rounded p-2">
            <option value='0'>0</option>
<option value='1'>1</option>
<option value='2'>2</option>
<option value='3'>3</option>
<option value='4'>4</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Regular Sheer #5</span>
          <select name="E28" className="w-full border rounded p-2">
            <option value='1 FOOT'>1 FOOT</option>
<option value='2 FOOT'>2 FOOT</option>
<option value='3 FOOT'>3 FOOT</option>
<option value='4 FOOT'>4 FOOT</option>
<option value='5 FOOT'>5 FOOT</option>
<option value='6 FOOT'>6 FOOT</option>
<option value='7 FOOT'>7 FOOT</option>
<option value='8 FOOT'>8 FOOT</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">How Many This Length</span>
          <select name="F28" className="w-full border rounded p-2">
            <option value='0'>0</option>
<option value='1'>1</option>
<option value='2'>2</option>
<option value='3'>3</option>
<option value='4'>4</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">LED Sheer Descents</span>
          <select name="E30" className="w-full border rounded p-2">
            <option value='YES'>YES</option>
<option value='NO'>NO</option>
          </select>
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
REQUIRED OR IT WILL MESS UP A FORMULA</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">How many TOTAL LED Sheer Descents?</span>
          <select name="E31" className="w-full border rounded p-2">
            <option value='0'>0</option>
<option value='1'>1</option>
<option value='2'>2</option>
<option value='3'>3</option>
<option value='4'>4</option>
<option value='5'>5</option>
<option value='6'>6</option>
<option value='7'>7</option>
<option value='8'>8</option>
<option value='9'>9</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">LED Sheer #1</span>
          <select name="E32" className="w-full border rounded p-2">
            <option value='1 FOOT'>1 FOOT</option>
<option value='2 FOOT'>2 FOOT</option>
<option value='3 FOOT'>3 FOOT</option>
<option value='4 FOOT'>4 FOOT</option>
<option value='5 FOOT'>5 FOOT</option>
<option value='6 FOOT'>6 FOOT</option>
<option value='7 FOOT'>7 FOOT</option>
<option value='8 FOOT'>8 FOOT</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">How Many This Length</span>
          <select name="F32" className="w-full border rounded p-2">
            <option value='0'>0</option>
<option value='1'>1</option>
<option value='2'>2</option>
<option value='3'>3</option>
<option value='4'>4</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">LED Sheer #2</span>
          <select name="E33" className="w-full border rounded p-2">
            <option value='1 FOOT'>1 FOOT</option>
<option value='2 FOOT'>2 FOOT</option>
<option value='3 FOOT'>3 FOOT</option>
<option value='4 FOOT'>4 FOOT</option>
<option value='5 FOOT'>5 FOOT</option>
<option value='6 FOOT'>6 FOOT</option>
<option value='7 FOOT'>7 FOOT</option>
<option value='8 FOOT'>8 FOOT</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">How Many This Length</span>
          <select name="F33" className="w-full border rounded p-2">
            <option value='0'>0</option>
<option value='1'>1</option>
<option value='2'>2</option>
<option value='3'>3</option>
<option value='4'>4</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">LED Sheer #3</span>
          <select name="E34" className="w-full border rounded p-2">
            <option value='1 FOOT'>1 FOOT</option>
<option value='2 FOOT'>2 FOOT</option>
<option value='3 FOOT'>3 FOOT</option>
<option value='4 FOOT'>4 FOOT</option>
<option value='5 FOOT'>5 FOOT</option>
<option value='6 FOOT'>6 FOOT</option>
<option value='7 FOOT'>7 FOOT</option>
<option value='8 FOOT'>8 FOOT</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">How Many This Length</span>
          <select name="F34" className="w-full border rounded p-2">
            <option value='0'>0</option>
<option value='1'>1</option>
<option value='2'>2</option>
<option value='3'>3</option>
<option value='4'>4</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">LED Sheer #4</span>
          <select name="E35" className="w-full border rounded p-2">
            <option value='1 FOOT'>1 FOOT</option>
<option value='2 FOOT'>2 FOOT</option>
<option value='3 FOOT'>3 FOOT</option>
<option value='4 FOOT'>4 FOOT</option>
<option value='5 FOOT'>5 FOOT</option>
<option value='6 FOOT'>6 FOOT</option>
<option value='7 FOOT'>7 FOOT</option>
<option value='8 FOOT'>8 FOOT</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">How Many This Length</span>
          <select name="F35" className="w-full border rounded p-2">
            <option value='0'>0</option>
<option value='1'>1</option>
<option value='2'>2</option>
<option value='3'>3</option>
<option value='4'>4</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">LED Sheer #5</span>
          <select name="E36" className="w-full border rounded p-2">
            <option value='1 FOOT'>1 FOOT</option>
<option value='2 FOOT'>2 FOOT</option>
<option value='3 FOOT'>3 FOOT</option>
<option value='4 FOOT'>4 FOOT</option>
<option value='5 FOOT'>5 FOOT</option>
<option value='6 FOOT'>6 FOOT</option>
<option value='7 FOOT'>7 FOOT</option>
<option value='8 FOOT'>8 FOOT</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">How Many This Length</span>
          <select name="F36" className="w-full border rounded p-2">
            <option value='0'>0</option>
<option value='1'>1</option>
<option value='2'>2</option>
<option value='3'>3</option>
<option value='4'>4</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Deck Jets</span>
          <select name="E38" className="w-full border rounded p-2">
            <option value='YES'>YES</option>
<option value='NO'>NO</option>
          </select>
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
REQUIRED OR IT WILL MESS UP A FORMULA</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">How many Deck Jets?</span>
          <select name="E39" className="w-full border rounded p-2">
            <option value='0'>0</option>
<option value='1'>1</option>
<option value='2'>2</option>
<option value='3'>3</option>
<option value='4'>4</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Electric Has to be Ran How Far?</span>
          <input type="text" name="E43" className="w-full border rounded p-2" placeholder="Electric Has to be Ran How Far?" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">2 Story House?</span>
          <select name="H43" className="w-full border rounded p-2">
            <option value='YES'>YES</option>
<option value='NO'>NO</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Existing Pool Panel (Breaker Box)?</span>
          <select name="E44" className="w-full border rounded p-2">
            <option value='YES'>YES</option>
<option value='NO'>NO</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Automation</span>
          <select name="E45" className="w-full border rounded p-2">
            <option value='BASIC - TCPX'>BASIC - TCPX</option>
<option value='PANEL - POOL ONLY'>PANEL - POOL ONLY</option>
<option value='PANEL - POOL/SPA'>PANEL - POOL/SPA</option>
<option value='NO PANEL - POOL ONLY'>NO PANEL - POOL ONLY</option>
<option value='NO PANEL - POOL/SPA'>NO PANEL - POOL/SPA</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Filter</span>
          <select name="E46" className="w-full border rounded p-2">
            <option value='200'>200</option>
<option value='340'>340</option>
<option value='460'>460</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Pump</span>
          <select name="E47" className="w-full border rounded p-2">
            <option value='1.65HP'>1.65HP</option>
<option value='1.85HP'>1.85HP</option>
<option value='2.7HP'>2.7HP</option>
<option value='3.8HP'>3.8HP</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Will it Need a Feature Pump?</span>
          <select name="E48" className="w-full border rounded p-2">
            <option value='YES'>YES</option>
<option value='NO'>NO</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Size?</span>
          <select name="G48" className="w-full border rounded p-2">
            <option value='1.65HP'>1.65HP</option>
<option value='1.85HP'>1.85HP</option>
<option value='2.7HP'>2.7HP</option>
<option value='3.8HP'>3.8HP</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Will it Need a Spa/3rd Pump?</span>
          <select name="E49" className="w-full border rounded p-2">
            <option value='YES'>YES</option>
<option value='NO'>NO</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Size?</span>
          <select name="G49" className="w-full border rounded p-2">
            <option value='1.65HP'>1.65HP</option>
<option value='1.85HP'>1.85HP</option>
<option value='2.7HP'>2.7HP</option>
<option value='3.8HP'>3.8HP</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Do they want Salt?</span>
          <select name="E50" className="w-full border rounded p-2">
            <option value='YES'>YES</option>
<option value='NO'>NO</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Blower</span>
          <select name="E51" className="w-full border rounded p-2">
            <option value='YES'>YES</option>
<option value='NO'>NO</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Size?</span>
          <select name="G51" className="w-full border rounded p-2">
            <option value='1.5HP'>1.5HP</option>
<option value='2HP'>2HP</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">IF HEATER → WHAT TYPE?</span>
          <select name="E52" className="w-full border rounded p-2">
            <option value='NO HEATER'>NO HEATER</option>
<option value='GAS HEATER'>GAS HEATER</option>
<option value='ELECTRIC HEAT PUMP'>ELECTRIC HEAT PUMP</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">IF ELECTRIC What Size? ---→</span>
          <select name="G52" className="w-full border rounded p-2">
            <option value='103K BTU 2000R'>103K BTU 2000R</option>
<option value='116K BTU 2500R'>116K BTU 2500R</option>
<option value='130K BTU 3000R'>130K BTU 3000R</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">IF GAS → WHAT TYPE?</span>
          <select name="E53" className="w-full border rounded p-2">
            <option value='NATURAL GAS'>NATURAL GAS</option>
<option value='PROPANE'>PROPANE</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Size?</span>
          <select name="G53" className="w-full border rounded p-2">
            <option value='260 GAS'>260 GAS</option>
<option value='400 GAS'>400 GAS</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">IF GAS → EQ DISTANCE IS WHAT?</span>
          <input type="text" name="E54" className="w-full border rounded p-2" placeholder="IF GAS → EQ DISTANCE IS WHAT?" />
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Footer LENGTH LNFT</span>
          <input type="text" name="E57" className="w-full border rounded p-2" placeholder="Footer LENGTH LNFT" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
Calculate from Pool Studio</small>
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">Is at least 1 Screen Corner Post on the Pool Shell?</span>
          <select name="F58" className="w-full border rounded p-2">
            <option value='YES'>YES</option>
<option value='NO'>NO</option>
          </select>
          
        </label>
        
        <label className="block mb-4">
          <span className="block font-medium mb-1">What is the LENGTH of THAT Pool Wall?</span>
          <input type="text" name="F59" className="w-full border rounded p-2" placeholder="What is the LENGTH of THAT Pool Wall?" />
          <small class='text-gray-500 block text-xs italic'>gleas1ba:
I use this to determine the type and amount of #5 rebar I need in the beam of the back wall to support the screen</small>
        </label>
        
        <button type="submit" className="mt-6 bg-blue-600 text-white px-4 py-2 rounded">Submit</button>
      </form>
    </main>
  );
}

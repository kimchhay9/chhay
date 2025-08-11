
<template>
  <div class="p-5 bg-slate-50 min-h-screen">
    <div class="bg-white rounded-xl shadow flex flex-col justify-between p-6 max-w-6xl mx-auto">
      <div class="head w-full flex justify-between">
        <div class="industry headItem gap-4 flex flex-col">
          <div class="industryInput flex gap-4">
            <label class="small" for="industry">ក្រសួង <span class="text-red-600">*</span></label>
            <input type="text" id="industry" v-model="form.industry" class="inp focus:outline-none border-0">
          </div>
          <div class="industryInput flex gap-4">
            <label for="industry">អង្គភាព <span class="text-red-600">*</span></label>
            <input type="text" id="ministry" v-model="form.ministry" class="inp focus:outline-none border-0">
          </div>
        </div>
        <div class="bavachanacheat headItem moul">ជាតិ​ សាសនា​ ព្រះមហាក្សត្រ</div>
        <div class="photo headItem">
          <div class="flex flex-col items-center">
      <!-- Upload Frame -->
      <label
        for="fileUpload"
        class="w-40 h-40 rounded-5 border border-dashed border-blue-500 flex items-center justify-center cursor-pointer overflow-hidden mb-2"
      >
        <img
          v-if="previewImage"
          :src="previewImage"
          alt="Preview"
          class="object-cover w-40 h-40"
        />
        <span v-else class="text-blue-500 text-sm text-center">Click to Upload</span>
      </label>
  
      <!-- Hidden File Input -->
      <input
        id="fileUpload"
        type="file"
        accept="image/*"
        class="hidden"
        @change="handleFileUpload"
      />
  
      <!-- Optional Upload Button -->
      <button
        class="bg-blue-500 text-white px-4 py-2 rounded"
        @click="$refs.fileUpload.click()"
      >
        រូបថតថ្មី៤X៦
      </button>
      
    </div>
        </div>
        
      </div>
      <div class="body  w-full">
        <div class="title text-center">
          <h1 class="moul">ប្រវត្តិរូបសង្ខេប</h1>
        </div>
        <div class="personTitle">
          <h1 class="moulSmall">ព័ត៌មានផ្ទាល់ខ្លួន</h1>
        </div>
        <div class="personalDetail">
          <div class="row grid grid-cols-2 md:grid-cols-4 mt-4">
            <div class="personalId flex items-center">
              <label class="content nowrap" for="">លេខអត្តសញ្ញាណប័ណ្ណ<span class="text-red-600">*</span></label>
              <input type="text" v-model="form.idNumber" class="inp focus:outline-none border-0">
            </div>
            <div class="personalId flex items-center">
              <label class="content nowrap" for="">គោត្ដនាម ​និងនាម<span class="text-red-600">*</span></label>
              <input type="text" v-model="form.name" class="inp focus:outline-none border-0">
            </div>
            <div class="personalId flex items-center">
              <label class="content nowrap" for="">អក្សរពុម្ភឡាតាំង<span class="text-red-600">*</span></label>
              <input type="text" v-model="form.engName" class="inp focus:outline-none border-0">
            </div>
            <div class="gender flex">
              <label class="text-sm font-medium">ភេទ<span class="text-red-600">*</span></label>
              <div class="flex items-center space-x-4">
                <label class="inline-flex items-center space-x-2">
                  <input type="radio" name="gender" value="male" class="form-radio text-blue-600" />
                  <span>ប្រុស</span>
                </label>
                <label class="inline-flex items-center space-x-2">
                  <input type="radio" name="gender" value="female" class="form-radio text-pink-500" />
                  <span>ស្រី</span>
                </label>
              </div>
            </div>
          </div>
          <div class="row grid grid-cols-2 md:grid-cols-4 mt-4">
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">-ថ្ងៃខែឆ្នាំកំណើត<span class="text-red-600">*</span></label>
              <input type="date" v-model="form.date" class="inp focus:outline-none border-0">
            </div>
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">សញ្ជាតិ<span class="text-red-600">*</span></label>
              <input type="text" v-model="form.nationality" class="inp focus:outline-none border-0">
            </div>
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">កើតនៅរាជធានី​/ខេត្ត<span class="text-red-600">*</span></label>
              
            <select
            v-model="form.province"
  class="p-2 border border-gray-300 w-35 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500">
  <option disabled selected>Select</option>
  <option v-for="data in placeOptions" :key="data.id" :value="data.id">
    {{ data.name }}
  </option>
</select>

            </div>
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">ឃុំ/សង្កាត់<span class="text-red-600">*</span></label>
              <!-- <input type="text" v-model="form.address" class="inp focus:outline-none border-0"> -->
               <select
               v-model="form.communes"
  class="p-2 border border-gray-300 w-40 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500">
  <option disabled selected>Select</option>
  <option v-for="data in filteredcommunes" :key="data.id" :value="data.name">
    {{ data.name }}
  </option>
</select>
            </div>
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">ក្រុង/ស្រុក/ខណ្ឌ<span class="text-red-600">*</span></label>
              <!-- <input type="text" v-model="form.address" class="inp focus:outline-none border-0"> -->
               <select
               v-model="form.districts"
  class="p-2 border border-gray-300 w-35 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500">
  <option disabled selected>Select</option>
  <option v-for="data in filteredDistricts" :key="data.id" :value="data.name">
    {{ data.name }}
  </option>
</select>
            </div>
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">ភូមិ​<span class="text-red-600">*</span></label>
              <select
              v-model="form.villages"
  class="p-2 border border-gray-300 w-50 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500">
  <option disabled selected>Select</option>
  <option v-for="data in filteredvillages" :key="data.id" :value="data.name">
    {{ data.name }}
  </option>
</select>
            </div>
          </div>
          <div class="row grid grid-cols-2 md:grid-cols-4 mt-4">
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">លេខទូរស័ព្ទផ្ទាល់ខ្លួន</label>
              <input type="text " v-model="form.ownNumber" class="inp focus:outline-none w-35 border-0">
            </div>
            <div class="personalId flex items-center ">
              <label class="content nowrap " for="">លេខទូរស័ព្ទក្នុងករណីបន្ទាន់</label>
              <input type="text" v-model="form.urgentNumber" class="inp focus:outline-none w-30 border-0">
            </div>
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">អុីម៉ែល</label>
              <input type="text" v-model="form.Email" class="inp focus:outline-none w-50 border-0">
            </div>
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">លេខទូរស័ព្ទរបស់អង្គភាព</label>
              <input type="text" v-model="form.placeNumber" class="inp focus:outline-none w-40 border-0">
            </div>
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">ផ្សេងៗ</label>
              <input type="text" v-model="form.other" class="inp focus:outline-none border-0">
            </div>
          </div>
          <div class="row grid mt-4 w-full">
            <div class="personalId flex items-center w-full ">
              <label class="moulSmall nowrap" for="">អាស័យដ្ឋានបច្ចុប្បន្ន​ :</label>
              <input type="text" v-model="form.currentAddress" class="inp focus:outline-none border-0 w-full">
            </div>
          </div>
          <div class="personTitle mt-4">
            <h1 class="moulSmall">ស្ថានភាពបច្ចុប្បន្ន</h1>
          </div>
          <div class="row grid grid-cols-2 md:grid-cols-4 mt-4">
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">ធ្ចើការនៅក្រសួង/អង្គភាព/ស្ថាប័ន</label>
              <input type="text" v-model="form.workOrganization" class="inp focus:outline-none w-25 border-0">
            </div>
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">មុខតំណែង​បច្ជុប្បន្ន</label>
              <input type="text" v-model="form.position" class="inp focus:outline-none border-0">
            </div>
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">ក្របខ័ណ្ណ​​ ឋានន្តរស័ក្តិ និងថ្នាក់</label>
              <input type="text" v-model="form.Level" class="inp focus:outline-none w-35 border-0">
            </div>
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">អត្តលេខមន្ត្រីរាជការ</label>
              <input type="text" v-model="form.governmentNumber" class="inp focus:outline-none border-0">
            </div>
          </div>
          <div class="row grid mt-4 w-full">
            <div class="personalId flex items-center w-full ">
              <label class="moulSmall nowrap" for="">អតីតភាពការងារ(គិតពីថ្ងៃចូលបម្រើការងារក្នុង​​មុខងារសាធារណៈ​ ឬការងាររដ្ឋ):</label>
              <input type="text" v-model="form.pastWork" class="inp focus:outline-none border-0 w-full">
            </div>
          </div>
          <div class="row grid grid-cols-2 mt-4 w-full gap-4">
            <div class="personalId flex items-center w-full ">
              <label class="moulSmall nowrap" for="">ភាសាបរទេស</label>
              <select v-model="form.foreignLanguage" class="inp focus:outline-none border-0 w-full">
                <option value="">-- ជ្រើសរើស --</option>
                <option value="english">អង់គ្លេស</option>
                <option value="french">បារាំង</option>
                <option value="chinese">ចិន</option>
                <option value="japanese">ជប៉ុន</option>
                <option value="korean">កូរ៉េ</option>
                <option value="german">អាល្លឺម៉ង់</option>
                <option value="spanish">អេស្ប៉ាញ</option>
                <option value="russian">រុស្ស៊ី</option>
              </select>
            </div>
            <div class="personalId flex items-center w-full ">
              <label class="content nowrap" for="">ភាសាផ្សេងទៀត</label>
              <input type="text" v-model="form.otherLangauge" class="inp focus:outline-none border-0 w-full">
            </div>
          </div>
          <div class="row grid mt-4 w-full">
            <div class="personalId flex items-center w-full ">
              <label class="moulSmall nowrap" for="">កម្រិតវប្បធម៍ទូទៅ</label>
              <input type="text" v-model="form.cultureLevel" class="inp focus:outline-none border-0 w-full">
            </div>
          </div>
          
          <div class="row grid grid-cols-2 md:grid-cols-4 mt-4">
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">ថ្ងៃខែឆ្នាំបញ្ចប់ការសិក្សា</label>
               <input type="date"  class="inp focus:outline-none border-0 w-full">
            </div>
          </div>
          <div class="row grid mt-4 w-full">
            <div class="personalId flex items-center w-full ">
              <label class="moulSmall nowrap" for="">កម្រិតសញ្ញាបត្រចុងក្រោយៈ</label>
              <input type="text" v-model="form.lastCertification" class="inp focus:outline-none border-0 w-full">
            </div>
          </div>
          <div class="row grid mt-4 w-full">
            <div class="personalId flex items-center w-full ">
              <label class="content nowrap" for="">គ្រឺំះស្ថានសិក្សា</label>
              <input type="text" v-model="form.studyIndustry" class="inp focus:outline-none border-0 w-full">
            </div>
          </div>
          <div class="row grid mt-4 w-full">
            <div class="personalId flex items-center w-full ">
              <label class="content nowrap" for="">ជំនាញសិក្សា</label>
              <input type="text" v-model="form.studyDepartment" class="inp focus:outline-none border-0 w-full">
            </div>
          </div>
          <div class="row grid mt-4 w-full">
            <div class="personalId flex items-center w-full ">
              <label class="content nowrap" for="">ថ្ងៃខែឆ្នាំបញ្ចប់ការសិក្សា</label>
              <input type="date"  class="inp focus:outline-none border-0 w-full">
            </div>
          </div>
          <Table titleWork="ព័តមានពាក់ព័ន្ធការងារក្នុងមុខងារសាធារណៈ"/>
          <Table titleWork="ព័តមានពាក់ព័ន្ធការងារក្នុងមុខងារហិរញវត្ថុសាធារណៈ"/>
          <div class="policy bg-gray-100 p-4 mt-4">
            <div class="title text-center">
              <h1 class="content">ខ្ញុំបាទ/នាងខ្ញុំសុំទទួលខុសត្រូវចមពោះមុខច្បាប់ ព័ត៌មានបំពេញក្នុងប្រវត្តរូបខាងលើនេះពិតជាត្រឹមត្រូវពិតប្រាកដមែន។</h1>
            </div>
            <div class="personTitle mt-4">
              <h1 class="content">បានឃើញ និងបញ្ជាក់ថា ព័ត៌មានដែលលោក​​/លោកស្រី</h1>
            </div>
            <div class="row grid mt-4 w-full">
              <div class="personalId flex items-center w-full ">
                <label class="content nowrap" for="">ឈ្មោះបេក្ខជន</label>
                <input type="text" v-model="form.candidateName" class="inp focus:outline-none border-0 w-full">
              </div>
            </div>
            <div class="personTitle mt-2">
              <h1 class="content">បានអះអាងខាងលើពិតជាត្រឹមត្រូវពិតប្រាកដមែន។</h1>
            </div>
            <div class="row grid grid-cols-2 mt-4">
              <div class="personalId flex items-center ">
                <label class="content nowrap font-bold" for="">ថ្ងៃខែឆ្នាំដែលប្រធានអង្គភាពចុះហត្ថលេខា</label>
                <input type="date" v-model="form.organizationLeaderSignDate" class="inp focus:outline-none border-0 w-full">
              </div>
              <div class="personalId flex items-center ">
                <label class="content nowrap font-bold" for="">ថ្ងៃខែឆ្នាំដែលសាមីខ្លួនចុះហត្ថលេខា</label>
                <input type="date" v-model="form.personalSign" class="inp focus:outline-none border-0 w-full">
              </div>
            </div>
            <div class="title mt-4">
              <h1 class="content"><span class="font-bold">បញ្ជាក់</span> :​សូមភ្ជាប់មកជាមួយនូវ៖</h1>
            </div>
            <div class="title mt-2 ml-2">
              <h1 class="content">(១). រូបថតថ្មី៤X៦ ផ្ទៃពណ៌ខៀវចំនួន ២សន្លឹក (បុរស អាវធំក្រវ៉ាត់ក; ស្រ្តី;អាវធំ ឬ អាវប៉ាក់</h1>
              <h1 class="content">(២). វិញ្ញបនបត្របញ្ជាក់ការសិក្សា ឬលទ្ធផលប្រឡងបញ្ជប់ នៃវគ្គCetificate Program ឬវគ្គ Teachnical Course ដែលចេញដោយ វិទ្យាស្ថានសេដ្ឋកិច្ចនិងហិរញ្ញវត្ថុ(សម្រាប់សិក្ខាកាមចូលរៀនកម្រិតទី២ឡើងទៅ).</h1>
              <h1 class="content">(៣). លិខិតតាំងស៊ុបក្នុងក្របខណ្ឌ ឬប្រកាសទទួលស្គាល់មន្រ្តីជាប់កិច្ចសន្យា</h1>
              <h1 class="content">(៤). លិខិតតែងតាំងក្នុងមុខតំណែងបច្ចុប្បន្ន(មុខតំណែងក្នុងមុខងារសាធារណៈ);</h1>
              <h1 class="content">(៥). ប្រកាស ឬសេចក្តីសម្រេច ឬដីកា បញ្ជាក់ពីការតែងតាំងជា ក្រុមការងារថវិកាក្រុមលទ្ធកម្ម រជ្ជទេយ្យករបុរេប្រទាន/រង រជ្ជទេយ្យករ ចំណូល/រង ក្រុមការងារគ្រប់គ្រងបញ្ជីសារពីភណ្ឌទ្រព្យសម្បត្តិរដ្ឋ,ឬសេចក្តីបញ្ជាក់របស់ប្រធាន អង្គភាព ថាកំពុងបម្រើការងារពាក់ព័ន្ធនឹងជំនាញដែលត្រូវសិក្សា (តាមទម្រង់ B1 ដូចមានជូនភ្ជាប់), និង</h1>
              <h1 class="content">(៦). អត្តសញ្ញាណប័ណ្ណសញ្ជាតិខ្មែរ (ថតចម្លង)។</h1>
              <h1 class="content">..............</h1>
              <h1 class="content">-ប្រធានអង្គភាព សំដៅដល់ប្រធាននាយកដ្ឋានបុគ្គលិក ឬប្រធានអង្គភាពដែលទទួលបន្ទុកគ្រប់គ្រងបុគ្គលិក ឬប្រធានអង្គភាពគ្រប់គ្រងផ្ទាល់។</h1>
            </div>
            <div class="btn flex gap-4 justify-end">
              <button class="bg-green-500 text-white px-4 py-2 rounded mt-4">
                <span class="content">បញ្ជូន</span>

              </button>
              <button class="text-white px-4 py-2 rounded mt-4">
                <span class="content">កំណត់ឡើងវិញ</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { ref } from 'vue'
import Table from './Table.vue'
import { Tab } from 'primevue'
import { computed, watch } from 'vue'

import communes from '/src/db/communes.json'
import districts from '/src/db/districts.json'
import villages from '/src/db/villages.json'

const districtsData = ref(districts);
const communesData = ref(communes);
const villagesData = ref(villages);


const form = reactive({
  firstName: '',
  lastName: '',
  gender: '',
  birthDate: '',
  nationality: '',
  province: '',
  district: '',
  village: '',
  commune: '',
  phone: '',
  email: '',
  ministry: '',
  unit: ''
})

const previewImage = ref(null)

function handleFileUpload(event) {
  const file = event.target.files[0]
  if (file && file.type.startsWith('image/')) {
    previewImage.value = URL.createObjectURL(file)
  }
}

// const filteredDistricts = computed(() => {
//   return districtsData.value.filter(d => d.province_id === form.province)
// })


const placeOptions = ref(
[{"id": 1, "name": "Banteay Meanchey"},
 {"id": 10, "name": "Kratie"},
 {"id": 11, "name": "Mondul Kiri"},
 {"id": 12, "name": "Phnom Penh"},
 {"id": 13, "name": "Preah Vihear"},
 {"id": 14, "name": "Prey Veng"},
 {"id": 15, "name": "Pursat"},
 {"id": 16, "name": "Ratanak Kiri"},
 {"id": 17, "name": "Siemreap"},
 {"id": 18, "name": "Preah Sihanouk"},
 {"id": 19, "name": "Stung Treng"},
 {"id": 2, "name": "Battambang"},
 {"id": 20, "name": "Svay Rieng"},
 {"id": 21, "name": "Takeo"},
 {"id": 22, "name": "Oddar Meanchey"},
 {"id": 23, "name": "Kep"},
 {"id": 24, "name": "Pailin"},
 {"id": 25, "name": "Tboung Khmum"},
 {"id": 3, "name": "Kampong Cham"},
 {"id": 4, "name": "Kampong Chhnang"},
 {"id": 5, "name": "Kampong Speu"},
 {"id": 6, "name": "Kampong Thom"},
 {"id": 7, "name": "Kampot"},
 {"id": 8, "name": "Kandal"},
 {"id": 9, "name": "Koh Kong"}]
)

const filteredDistricts = computed(() => {
  
  return districtsData.value.filter(d => d.provinces_id === form.province)
})

const filteredCommunes = computed(() => {
  return communesData.value.filter(c => c.districts_id === form.districts)
})

const filteredVillages = computed(() => {
  return villagesData.value.filter(v => v.communes_id === form.communes)
})



watch(() => form.provinces, () => {
  form.districts = ''
  form.communes = ''
  form.villages = ''
})

watch(() => form.districts, () => {
  form.communes = ''
  form.villages = ''
})

watch(() => form.communes, () => {
  form.villages = ''
})


</script>

<style scoped>
/* No longer need custom styles for layout; handled by Tailwind classes */
</style>

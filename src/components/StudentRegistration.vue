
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
        Upload Photo
      </button>
    </div>
        </div>
        
      </div>
      <div class="body  w-full">
        <div class="title text-center">
          <h1 class="moul">ប្រវត្តរូបសង្ខេប</h1>
        </div>
        <div class="personTitle">
          <h1 class="moulSmall">ព័ត៌មានផ្ទាល់ខ្លួន</h1>
        </div>
        <div class="personalDetail">
          <div class="row grid grid-cols-2 md:grid-cols-4 mt-4">
            <div class="personalId flex items-center">
              <label class="content nowrap" for="">លេខអត្តសញ្ញាណប័ណ<span class="text-red-600">*</span></label>
              <input type="text" v-model="form.idNumber" class="inp focus:outline-none border-0">
            </div>
            <div class="personalId flex items-center">
              <label class="content nowrap" for="">កោត្ដនាម​និងនាម<span class="text-red-600">*</span></label>
              <input type="text" v-model="form.name" class="inp focus:outline-none border-0">
            </div>
            <div class="personalId flex items-center">
              <label class="content nowrap" for="">អក្សរឡាតាំង<span class="text-red-600">*</span></label>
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
              <label class="content nowrap" for="">កើតនៅរាជធានី​ ខេត្ត<span class="text-red-600">*</span></label>
              <input type="text" v-model="form.birthplace" class="inp focus:outline-none border-0">
            </div>
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">ឃុំសង្កាត់<span class="text-red-600">*</span></label>
              <input type="text" v-model="form.address" class="inp focus:outline-none border-0">
            </div>
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">ក្រុងស្រុកខណ្ឌ<span class="text-red-600">*</span></label>
              <input type="text" v-model="form.address" class="inp focus:outline-none border-0">
            </div>
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">ភូមិ​<span class="text-red-600">*</span></label>
              <input type="text" v-model="form.address" class="inp focus:outline-none border-0">
            </div>
          </div>
          <div class="row grid grid-cols-2 md:grid-cols-4 mt-4">
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">លេខផ្ទាល់ខ្លួន</label>
              <input type="text" v-model="form.ownNumber" class="inp focus:outline-none border-0">
            </div>
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">លេខក្នុងករណីបន្ទាន់</label>
              <input type="text" v-model="form.urgentNumber" class="inp focus:outline-none border-0">
            </div>
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">អុីម៉ែល</label>
              <input type="text" v-model="form.Email" class="inp focus:outline-none border-0">
            </div>
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">លេខរបស់អង្គភាព</label>
              <input type="text" v-model="form.placeNumber" class="inp focus:outline-none border-0">
            </div>
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">ផ្សេងៗ</label>
              <input type="text" v-model="form.other" class="inp focus:outline-none border-0">
            </div>
          </div>
          <div class="row grid mt-4 w-full">
            <div class="personalId flex items-center w-full ">
              <label class="moulSmall nowrap" for="">អាស័យដ្ឋានបច្ចុប្បន្ន</label>
              <input type="text" v-model="form.currentAddress" class="inp focus:outline-none border-0 w-full">
            </div>
          </div>
          <div class="personTitle mt-4">
            <h1 class="moulSmall">ស្ថានភាពបច្ចុប្បន្ន</h1>
          </div>
          <div class="row grid grid-cols-2 md:grid-cols-4 mt-4">
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">ធ្ចើការនៅក្រសួងអង្គភាពស្ថាប័ន</label>
              <input type="text" v-model="form.workOrganization" class="inp focus:outline-none border-0">
            </div>
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">មុខតំណែង</label>
              <input type="text" v-model="form.position" class="inp focus:outline-none border-0">
            </div>
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">ក្របខ័ណ្ណ​​ ថានន្តរស័ក្តិនិងថ្នាក់</label>
              <input type="text" v-model="form.Level" class="inp focus:outline-none border-0">
            </div>
            <div class="personalId flex items-center ">
              <label class="content nowrap" for="">អត្តលេខមន្ត្រីរាជការ</label>
              <input type="text" v-model="form.governmentNumber" class="inp focus:outline-none border-0">
            </div>
          </div>
          <div class="row grid mt-4 w-full">
            <div class="personalId flex items-center w-full ">
              <label class="moulSmall nowrap" for="">អតីតភាពការងារ(គិតចាប់ចូលបម្រើការងារ​​ មុខងារសាធារណ)</label>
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
              <label class="content nowrap" for="">ភាសាភ្សេងទៀត</label>
              <input type="text" v-model="form.otherLangauge" class="inp focus:outline-none border-0 w-full">
            </div>
          </div>
          <div class="row grid mt-4 w-full">
            <div class="personalId flex items-center w-full ">
              <label class="moulSmall nowrap" for="">កម្រិតវប្បធម៍ទូទៅ</label>
              <input type="text" v-model="form.cultureLevel" class="inp focus:outline-none border-0 w-full">
            </div>
          </div>
          <div class="row grid mt-4 w-full">
            <div class="personalId flex items-center w-full ">
              <label class="content nowrap" for="">ថ្ងៃបញ្ចប់ការសិក្សា</label>
              <input type="text" v-model="form.endDateStudy" class="inp focus:outline-none border-0 w-full">
            </div>
          </div>
          <div class="row grid mt-4 w-full">
            <div class="personalId flex items-center w-full ">
              <label class="moulSmall nowrap" for="">កម្រិតសញ្ញាបត្រចុងក្រោយ</label>
              <input type="text" v-model="form.lastCertification" class="inp focus:outline-none border-0 w-full">
            </div>
          </div>
          <div class="row grid mt-4 w-full">
            <div class="personalId flex items-center w-full ">
              <label class="content nowrap" for="">គ្រិះស្ថានសិក្សា</label>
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
              <label class="content nowrap" for="">ថ្ងៃបញ្ចប់ការសិក្សា</label>
              <input type="text" v-model="form.endDateStudy2" class="inp focus:outline-none border-0 w-full">
            </div>
          </div>
          <Table titleWork="ព័តមានពាក់ព័ន្ទក្នុងមុខងារសាធារណ"/>
          <Table titleWork="ព័តមានពាក់ព័ន្ទក្នុងមុខងារហិរញវត្ថុសាធារណ"/>
          <div class="policy bg-gray-100 p-4 mt-4">
            <div class="title text-center">
              <h1 class="content">ខ្ញុំបាទនាងខ្ញុំសុំទទួលខុសត្រូវចមពោះមុខច្បាប់ ព័ត៌មានបំពេញក្នុងប្រវត្តរូបខាងលើនេះពិតជាត្រឹមត្រូវពិតប្រាកដមែន</h1>
            </div>
            <div class="personTitle mt-4">
              <h1 class="content">បានឃើញនិងបញ្ជាក់ថាព័តមានដែលលោក​​ លោកស្រី</h1>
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
                <label class="content nowrap font-bold" for="">ថ្ងៃដែលប្រធានអង្គាភាពចុះហត្ថលេខា</label>
                <input type="date" v-model="form.organizationLeaderSignDate" class="inp focus:outline-none border-0 w-full">
              </div>
              <div class="personalId flex items-center ">
                <label class="content nowrap font-bold" for="">ថ្ងៃដែលសាមីខ្លួនចុះហត្ថលេខា</label>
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
            </div>
            <div class="btn flex gap-4 justify-end">
              <button class="bg-blue-800 text-white px-4 py-2 rounded mt-4">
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
</script>

<style scoped>
/* No longer need custom styles for layout; handled by Tailwind classes */
</style>

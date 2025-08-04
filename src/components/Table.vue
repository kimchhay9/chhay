<template>
    <div class="row row grid mt-4 w-full">
        <label class="moulSmall nowrap" for="">{{ titleWork }}</label>
        <div class="personalId flex items-center w-full mt-4 p-4  bg-gray-100">
            <table class="table table-striped table-bordered w-full">
                <thead>
                    <tr>
                        <th class="text-left">ថ្ងៃចូលបំពេញការងារ</th>
                        <th class="text-left">ថ្ងៃបញ្ចប់ការងារ</th>
                        <th class="text-left">ក្រសួង</th>
                        <th class="text-left">អង្គនាយកដ្ឋាន ឬ​ អង្គភាព</th>
                        <th class="text-left">នាយកដ្ឋាន</th>
                        <th class="text-left">តួនាទី</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="item in tableData" :key="item.id" class="text-center" >
                        <td><input type="date" class="inp border-0 foucs:outline-none" :value="item.startDate" /></td>
                        <td><input type="date" class="inp border-0 foucs:outline-none" :value="item.endDate" /></td>
                        <td><input type="text" class="inp border-0 foucs:outline-none" :value="item.ministry" /></td>
                        <td><input type="text" class="inp border-0 foucs:outline-none" :value="item.department" /></td>
                        <td><input type="text" class="inp border-0 foucs:outline-none" :value="item.division" /></td>
                        <td><input type="text" class="inp border-0 foucs:outline-none" :value="item.role" /></td>
                    </tr>
                </tbody>
            </table>
        </div>
        <div class="addRow mt-4">
            <button id="addRecord" class="addBtn" @click="addRecord">បន្ថែម</button>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
  titleWork: {
    type: String,
    required: true
  }
})

import { text } from '@primeuix/themes/aura/inlinemessage';
import { ref } from 'vue';
const tableData = ref([
    { id: 1, startDate: '10-10-2022', endDate: '10-12-2024', ministry: 'Ministry of Education', department: 'Department of Higher Education', division: 'Division A', role: 'Administrator' },
    { id: 2, startDate: '11-11-2022', endDate: '11-12-2024', ministry: 'Ministry of Health', department: 'Department of Public Health', division: 'Division B', role: 'Manager' },
    { id: 3, startDate: '12-12-2022', endDate: '12-12-2024', ministry: 'Ministry of Agriculture', department: 'Department of Crop Production', division: 'Division C', role: 'Supervisor' }
]);

const addRecord = () => {
    const newId = tableData.value.length + 1;
    tableData.value.push({
        id: newId,
        startDate: '',
        endDate: '',
        ministry: '',
        department: '',
        division: '',
        role: ''
    });
};
</script>
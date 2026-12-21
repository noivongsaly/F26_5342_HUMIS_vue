import {createRouter, createWebHistory} from 'vue-router'

import HumisHomepage from "@/views/HumisHomepage.vue";
import AboutUs from '@/views/AboutUs.vue'
import ContactUs from "@/views/ContactUs.vue";
import FacultyAndStaffLandingPage from "@/views/faculty-and-staff/FacultyAndStaffLandingPage.vue";
import FacultyListing from "@/views/faculty-and-staff/FacultyListing.vue";
import StaffListing from "@/views/faculty-and-staff/StaffListing.vue";
import NewFaculty from "@/views/faculty-and-staff/NewFaculty.vue";
import FacultyDetails from "@/views/faculty-and-staff/FacultyDetails.vue";
import UndergraduateStudents from "@/views/undergraduate-students/UndergraduateStudents.vue";
import UndergraduateNav from "@/views/undergraduate-students/UndergraduateNav.vue";
import UndergraduateAdvising from "@/views/undergraduate-students/UndergraduateAdvising.vue";
import UndergraduateScholarships from "@/views/undergraduate-students/UndergraduateScholarships.vue";
import UndergraduateStudentsMain from "@/views/undergraduate-students/UndergraduateStudentsMain.vue";
import UndergraduateRequirements from "@/views/undergraduate-students/UndergraduateRequirements.vue";
import UndergraduateGraduation from "@/views/undergraduate-students/UndergraduateGraduation.vue";
import UndergraduateHandbook from "@/views/undergraduate-students/UndergraduateHandbook.vue";
import UndergraduateSAC from "@/views/undergraduate-students/UndergraduateSAC.vue";
import UndergraduatePAT from "@/views/undergraduate-students/UndergraduatePAT.vue";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: HumisHomepage,
            meta: {
                prettyName: 'Home page',
                hideMe: true,
            }
        },
        {
            path: '/about',
            name: 'about',
            component: AboutUs,
            meta: {
                prettyName: 'About Us',
            }
        },
        {
            path: '/contact-us',
            name: 'contact-us',
            component: ContactUs,
            meta: {
                prettyName: 'Contact Us',
            }
        },
        {
            path: '/undergraduate-students',
            name: 'undergraduate-students',
            component: UndergraduateStudents,
            redirect: { name: 'undergraduate-students-main' },

            children: [
                {
                    path: 'undergraduate-students-main',
                    name: 'undergraduate-students-main',
                    component: UndergraduateStudentsMain,
                },
                {
                    path: 'undergraduate-advising',
                    name: 'undergraduate-advising',
                    component: UndergraduateAdvising,
                },
                {
                    path: 'undergraduate-scholarships',
                    name: 'undergraduate-scholarships',
                    component: UndergraduateScholarships,
                },
                {
                    path: 'undergraduate-requirements',
                    name: 'undergraduate-requirements',
                    component: UndergraduateRequirements,
                },
                {
                    path: 'undergraduate-graduation',
                    name: 'undergraduate-graduation',
                    component: UndergraduateGraduation,
                },
                {
                    path: 'undergraduate-handbook',
                    name: 'undergraduate-handbook',
                    component: UndergraduateHandbook,
                },
                {
                    path: 'undergraduate-SAC',
                    name: 'undergraduate-SAC',
                    component: UndergraduateSAC,
                },
                {
                    path: 'undergraduate-PAT',
                    name: 'undergraduate-PAT',
                    component: UndergraduatePAT,
                }
            ],
            meta: {
                prettyName: 'Undergraduate Students',
            }
        },
        {
            path: '/faculty-and-staff',
            name: 'faculty-and-staff',
            component: FacultyAndStaffLandingPage,
            redirect: {name: 'new-faculty'},
            /* These are this pages's (route's) child routes (or pages) */
            children: [
                {
                    path: 'new-faculty',
                    name: 'new-faculty',
                    component: NewFaculty,
                },
                {
                    path: 'faculty-listing',
                    name: 'faculty-listing',
                    component: FacultyListing,
                },
                {
                    path: 'staff-listing',
                    name: 'staff-listing',
                    component: StaffListing,
                },
                {
                    path: 'faculty-details/:facultyId',
                    name: 'faculty-details',
                    component: FacultyDetails,
                }
            ],

            meta: {
                prettyName: 'Faculty and Staff',
            }
        },


    ],
})

export default router

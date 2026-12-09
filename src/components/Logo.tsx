import { defineComponent } from 'vue';

// the first letter of the Khmer alphabet, "ka"
export default defineComponent({
    name: 'Logo',
    setup() {
        return () => (
            <span class="grid size-9 place-items-center rounded-lg bg-accent font-khmer text-xl font-bold leading-none text-accent-on" aria-hidden="true">ក</span>
        );
    },
});

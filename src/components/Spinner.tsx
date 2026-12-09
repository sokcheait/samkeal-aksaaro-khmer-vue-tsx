import { defineComponent } from 'vue';

export default defineComponent({
    name: 'Spinner',
    setup() {
        return () => <span class="inline-block size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />;
    },
});

<template>
  <base-card>
    <form @submit.prevent="saveProfession">
      <div class="form-control">
        <label for="profession">Enter New Profession</label>
        <input type="text" name="profession" id="profession" ref="profession" />
      </div>
      <base-button>Save</base-button>
    </form>
  </base-card>
</template>

<script>
export default {
  data() {
    return {
      profession: '',
    };
  },
  methods: {
    saveProfession() {
      console.log(this.$refs.profession.value);
      this.$store.dispatch(
        'coach/updateCoachSkills',
        this.$refs.profession.value
      );
      this.$store.dispatch(
        'profession/saveProfessionData',
        this.$refs.profession.value
      );
      this.$router.replace('/coaches');
    },
  },
};
</script>

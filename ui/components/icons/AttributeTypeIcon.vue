<script setup lang="ts">
import {ICON_SERVER_URL} from "~/lib/urls";
import {type DogmaAttribute} from "~/refdata-openapi";

const props = defineProps<{
	dogmaAttribute: DogmaAttribute,
	size?: number
}>();

const realSize = props.size || 25;
const iconId = props.dogmaAttribute.iconId || 0;
const iconUrl = `${ICON_SERVER_URL}/icons/${iconId}`;
</script>

<template>
	<img :src="iconUrl" :width="realSize" :height="realSize" :style="`width:${realSize}px;height:${realSize}px;`" />
</template>

<style scoped>
img {
  display: inline-block;
}
</style>

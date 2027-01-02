import {describe, expect, it, vi} from "vitest";
import {ANCIENT_RELICS, BLUEPRINT, SHIP, SKINS} from "../../lib/categoryConstants";
import {getTypeIconUrl} from "../../lib/urls";

const {getType} = vi.hoisted(() => ({getType: vi.fn()}));
vi.mock("~/refdata", () => ({default: {getType}}));

describe("getTypeIconUrl", () => {
	it.each([
		[587, SHIP, "https://images.evetech.net/types/587/icon"],
		[691, BLUEPRINT, "https://images.evetech.net/types/691/bp"],
		[30752, ANCIENT_RELICS, "https://images.evetech.net/types/30752/relic"],
		[34599, SKINS, "https://icons.jita.space/types/34599/icon"],
	])("returns the icon URL of type %i in category %i", async (typeId: number, categoryId: number, expected: string) => {
		getType.mockResolvedValue({typeId, categoryId});
		expect(await getTypeIconUrl(typeId)).toEqual(expected);
	});
});

ServerEvents.recipes(event => {
    event.remove({ id: 'hexcasting:focus_rotated' })

    event.remove({ id: 'hexcasting:lens' })
    event.recipes.gtceu.alloy_smelter('lens')
        .itemInputs( '1x gtceu:amethyst_lens', '1x gtceu:glass_lens' )
        .itemOutputs( 'hexcasting:lens' )
        .duration(100)
        .EUt(30)

    event.recipes.gtceu.alloy_smelter('quenched_allay')
        .itemInputs( '1x minecraft:amethyst_shard', '1x gtceu:bismuth_ingot' )
        .itemOutputs( 'hexcasting:quenched_allay_shard' )
        .duration(200)
        .EUt(1920)

    event.remove({ id: 'computercraft:computer_normal' })
    event.remove({ id: 'computercraft:computer_advanced_upgrade' })
    event.remove({ id: 'computercraft:computer_command' })
    event.remove({ id: 'computercraft:pocket_computer_normal' })
    event.remove({ id: 'computercraft:pocket_computer_advanced_upgrade' })
    event.remove({ id: 'computercraft:turtle_normal' })
    event.remove({ id: 'computercraft:turtle_advanced_upgrade' })
    event.remove({ id: 'computercraft:monitor_normal' })
    event.remove({ id: 'computercraft:turtle_normal_overlays/rainbow_flag' })
    event.remove({ id: 'computercraft:turtle_normal_overlays/trans_flag' })
    event.remove({ id: 'computercraft:turtle_advanced_overlays/rainbow_flag' })
    event.remove({ id: 'computercraft:turtle_advanced_overlays/trans_flag' })

    event.recipes.gtceu.extractor('quenched_allay_extraction')
        .itemInputs( '1x hexcasting:quenched_allay' )
        .itemOutputs( '9x hexcasting:quenched_allay_shard' )
        .duration(50)
        .EUt(480)

    event.remove({ id: 'gtceu:shaped/steam_miner_bronze' })
    event.remove({ id: 'gtceu:shaped/steam_miner_steel' })
    event.remove({ id: 'gtceu:shaped/lv_miner' })
    event.remove({ id: 'gtceu:shaped/mv_miner' })
    event.remove({ id: 'gtceu:shaped/hv_miner' })
    event.remove({ id: 'gtceu:assembler/ev_large_miner' })
    event.remove({ id: 'gtceu:assembler/iv_large_miner' })
    event.remove({ id: 'gtceu:assembler/luv_large_miner' })

    event.remove({ output: '#c:tools/drill' })
    event.remove({ output: '#c:tools/chainsaw' })

    event.remove({ id: 'ae2:network/blocks/spatial_anchor' })
    event.remove({ id: 'ae2:tools/matter_cannon' })
    
    event.replaceOutput(
        { id: 'gtceu:extruder/nan_certificate'},
        'gtceu:nan_certificate',
        'hexcasting:creative_unlocker'
    )

    event.remove({ id: 'hexcasting:slate'})
    event.recipes.gtceu.cutter('slate_cutting')
        .itemInputs( 'hexcasting:slate_block' )
        .itemOutputs( '8x hexcasting:slate' )
        .duration(100)
        .EUt(7)
}) 
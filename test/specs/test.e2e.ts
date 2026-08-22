describe('Calculadora Android', () => {
    it('deve somar 2 + 3 e mostrar 5', async () => {
        const btn2 = await $('~2')
        await btn2.click()

        const btnPlus = await $('~plus')
        await btnPlus.click()

        const btn3 = await $('~3')
        await btn3.click()

        const btnEquals = await $('~equals')
        await btnEquals.click()

        const result = await $('id:com.google.android.calculator:id/result_final')
        await expect(result).toHaveText('5')
    })
})
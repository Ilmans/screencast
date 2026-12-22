<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Support\Str;

class CreateTopicRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'slug' => Str::slug($this->input('name', '')),
        ]);
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array|string>
     */
    public function rules(): array
    {
        $topic = $this->route('topic');
        $slugRule = Rule::unique('topics', 'slug');

        if ($topic) {
            $slugRule->ignore($topic->id);
        }

        return [
            'name' => ['required', 'string', 'max:255'],
            'slug' => [$slugRule],
            'image' => [$topic ? 'nullable' : 'required', 'image'],
            'description' => ['nullable', 'string', 'max:255'],
        ];
    }
}

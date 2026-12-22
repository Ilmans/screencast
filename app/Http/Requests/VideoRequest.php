<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class VideoRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array|string>
     */
    public function rules(): array
    {
        $externalIdRule = Rule::unique('videos', 'external_id')
            ->where('provider', 'youtube');
        $video = $this->route('video');

        if ($video) {
            $externalIdRule->ignore($video->id);
        }

        return [
            'series_id' => [
                $video ? 'sometimes' : 'required',
                'integer',
                'exists:series,id',
            ],
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'external_id' => ['required', 'string', 'max:255', $externalIdRule],
            'access_level' => ['required', 'in:free,premium'],
        ];
    }
}
